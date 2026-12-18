-- Englizilla: migrasi 005 - simpan progres belajar siswa di database. Aman diulang.

create table if not exists public.lesson_log (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  level_n    int  not null check (level_n between 1 and 7),
  unit_n     int  not null check (unit_n between 1 and 5),
  lesson_idx int  not null check (lesson_idx between 0 and 4),
  score      int  not null check (score between 0 and 100),
  created_at timestamptz not null default now()
);
create index if not exists lesson_log_user_idx on public.lesson_log (user_id, created_at desc);
alter table public.lesson_log enable row level security;
drop policy if exists ll_select on public.lesson_log;
create policy ll_select on public.lesson_log for select to authenticated
  using (user_id = auth.uid() or public.is_parent_of(user_id) or public.is_admin());
grant select on public.lesson_log to authenticated;

-- Progres hanya boleh berubah lewat fungsi di bawah (berurutan, satu pelajaran per panggilan).
revoke insert, update on public.lesson_progress from authenticated;

create or replace function public.record_lesson(p_level int, p_unit int, p_lesson int, p_score int) returns void
language plpgsql security definer set search_path = public as $$
declare done int;
begin
  if auth.uid() is null then raise exception 'harus login'; end if;
  if not exists (select 1 from public.profiles where id = auth.uid() and role = 'student') then raise exception 'hanya siswa'; end if;
  if p_level not between 1 and 7 or p_unit not between 1 and 5 or p_lesson not between 0 and 4 or p_score not between 0 and 100 then
    raise exception 'data tidak valid';
  end if;
  select lessons_done into done from public.lesson_progress where user_id = auth.uid() and level_n = p_level and unit_n = p_unit;
  done := coalesce(done, 0);
  if p_lesson <> done then return; end if;  -- sudah tercatat / melompat: abaikan
  if p_unit > 1 and coalesce((select lessons_done from public.lesson_progress
        where user_id = auth.uid() and level_n = p_level and unit_n = p_unit - 1), 0) < 5 then
    raise exception 'unit sebelumnya belum selesai';
  end if;
  insert into public.lesson_progress (user_id, level_n, unit_n, lessons_done, updated_at)
  values (auth.uid(), p_level, p_unit, done + 1, now())
  on conflict (user_id, level_n, unit_n) do update set lessons_done = excluded.lessons_done, updated_at = now();
  insert into public.lesson_log (user_id, level_n, unit_n, lesson_idx, score) values (auth.uid(), p_level, p_unit, p_lesson, p_score);
end $$;
revoke all on function public.record_lesson(int, int, int, int) from public, anon;
grant execute on function public.record_lesson(int, int, int, int) to authenticated;

-- Admin menautkan akun orang tua (lewat email) dengan anak (lewat Nomor Induk).
create or replace function public.admin_link_parent(p_email text, p_nis text) returns text
language plpgsql security definer set search_path = public, auth as $$
declare pid uuid; cid uuid;
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  select id into pid from auth.users where lower(email) = lower(btrim(p_email));
  if pid is null or not exists (select 1 from public.profiles where id = pid and role = 'parent') then raise exception 'akun orang tua tidak ditemukan'; end if;
  select id into cid from public.profiles where nis = upper(btrim(p_nis)) and role = 'student';
  if cid is null then raise exception 'nomor induk tidak ditemukan'; end if;
  insert into public.parent_children (parent_id, child_id) values (pid, cid) on conflict do nothing;
  return (select full_name from public.profiles where id = cid);
end $$;
revoke all on function public.admin_link_parent(text, text) from public, anon;
grant execute on function public.admin_link_parent(text, text) to authenticated;
