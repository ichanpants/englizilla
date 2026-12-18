-- Englizilla: skema awal Supabase.
-- Jalankan sekali di Supabase Dashboard > SQL Editor > New query > Run.
-- Aman dijalankan ulang: bagian create memakai "if not exists" / "or replace".

-- ============================ TABEL ============================

create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'parent' check (role in ('student', 'parent', 'admin')),
  full_name  text not null default '',
  username   text unique,
  level_n    int  not null default 1 check (level_n between 1 and 7),
  created_at timestamptz not null default now()
);

-- Orang tua terhubung ke akun anak (satu orang tua boleh punya beberapa anak).
create table if not exists public.parent_children (
  parent_id uuid not null references public.profiles(id) on delete cascade,
  child_id  uuid not null references public.profiles(id) on delete cascade,
  primary key (parent_id, child_id)
);

-- Bank soal. kind: placement (tes penempatan), unit (tes unit), level_test (tes akhir level).
create table if not exists public.questions (
  id             bigint generated always as identity primary key,
  kind           text not null check (kind in ('placement', 'unit', 'level_test')),
  level_n        int  not null check (level_n between 1 and 7),
  unit_n         int  check (unit_n between 1 and 4),
  skill          text check (skill in ('reading', 'listening', 'speaking', 'writing', 'grammar')),
  prompt         text not null,
  options        jsonb not null,
  answer_index   int  not null,
  explanation_id text,
  explanation_en text,
  published      boolean not null default false,
  created_by     uuid references public.profiles(id) on delete set null,
  created_at     timestamptz not null default now(),
  check (jsonb_typeof(options) = 'array' and answer_index >= 0 and answer_index < jsonb_array_length(options))
);

-- Materi belajar per level dan unit.
create table if not exists public.materials (
  id         bigint generated always as identity primary key,
  level_n    int  not null check (level_n between 1 and 7),
  unit_n     int  check (unit_n between 1 and 4),
  skill      text check (skill in ('reading', 'listening', 'speaking', 'writing', 'grammar')),
  title      text not null,
  body       text not null default '',
  file_url   text,
  published  boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Progres belajar: berapa pelajaran (0-5) yang selesai di tiap unit.
create table if not exists public.lesson_progress (
  user_id      uuid not null references public.profiles(id) on delete cascade,
  level_n      int  not null check (level_n between 1 and 7),
  unit_n       int  not null check (unit_n between 1 and 5), -- 5 = tes akhir level
  lessons_done int  not null default 0 check (lessons_done between 0 and 5),
  updated_at   timestamptz not null default now(),
  primary key (user_id, level_n, unit_n)
);

-- Riwayat tes (placement, unit, tes akhir level).
create table if not exists public.test_attempts (
  id         bigint generated always as identity primary key,
  user_id    uuid references public.profiles(id) on delete cascade,
  kind       text not null check (kind in ('placement', 'unit', 'level_test')),
  level_n    int  check (level_n between 1 and 7),
  unit_n     int  check (unit_n between 1 and 4),
  score      int  not null check (score >= 0),
  total      int  not null check (total > 0),
  created_at timestamptz not null default now(),
  check (score <= total)
);

-- ========================= FUNGSI BANTU =========================

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

create or replace function public.is_parent_of(child uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.parent_children where parent_id = auth.uid() and child_id = child)
$$;

-- Hanya admin yang boleh mengubah peran dan level.
create or replace function public.admin_set_role(target uuid, new_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  if new_role not in ('student', 'parent', 'admin') then raise exception 'peran tidak dikenal'; end if;
  update public.profiles set role = new_role where id = target;
end $$;

create or replace function public.admin_set_level(target uuid, new_level int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  update public.profiles set level_n = new_level where id = target;
end $$;

-- Akun baru selalu mulai sebagai 'parent'. Peran TIDAK diambil dari data pendaftaran,
-- jadi tidak ada yang bisa mendaftar langsung sebagai admin.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, role, full_name)
  values (new.id, 'parent', coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ===================== ROW LEVEL SECURITY =====================

alter table public.profiles        enable row level security;
alter table public.parent_children enable row level security;
alter table public.questions       enable row level security;
alter table public.materials       enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.test_attempts   enable row level security;

-- profiles: lihat diri sendiri, anak sendiri (orang tua), atau semua (admin).
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin() or public.is_parent_of(id));
drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- parent_children: hanya admin yang menghubungkan; pihak terkait boleh melihat.
drop policy if exists pc_select on public.parent_children;
create policy pc_select on public.parent_children for select to authenticated
  using (parent_id = auth.uid() or child_id = auth.uid() or public.is_admin());
drop policy if exists pc_admin_write on public.parent_children;
create policy pc_admin_write on public.parent_children for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- questions: placement test publik (tanpa login), soal lain hanya untuk yang login, admin bebas.
drop policy if exists q_read_placement on public.questions;
create policy q_read_placement on public.questions for select to anon, authenticated
  using (published and kind = 'placement');
drop policy if exists q_read_published on public.questions;
create policy q_read_published on public.questions for select to authenticated
  using (published);
drop policy if exists q_admin_all on public.questions;
create policy q_admin_all on public.questions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- materials
drop policy if exists m_read_published on public.materials;
create policy m_read_published on public.materials for select to authenticated
  using (published);
drop policy if exists m_admin_all on public.materials;
create policy m_admin_all on public.materials for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- lesson_progress: milik sendiri; orang tua dan admin boleh melihat.
drop policy if exists lp_select on public.lesson_progress;
create policy lp_select on public.lesson_progress for select to authenticated
  using (user_id = auth.uid() or public.is_parent_of(user_id) or public.is_admin());
drop policy if exists lp_write_self on public.lesson_progress;
create policy lp_write_self on public.lesson_progress for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists lp_update_self on public.lesson_progress;
create policy lp_update_self on public.lesson_progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- test_attempts: tulis untuk diri sendiri; lihat sendiri / anak / admin.
drop policy if exists ta_select on public.test_attempts;
create policy ta_select on public.test_attempts for select to authenticated
  using (user_id = auth.uid() or public.is_parent_of(user_id) or public.is_admin());
drop policy if exists ta_insert_self on public.test_attempts;
create policy ta_insert_self on public.test_attempts for insert to authenticated
  with check (user_id = auth.uid());

-- ======================= HAK AKSES (GRANT) =======================
-- "Grant API access to new tables automatically" dimatikan di proyek ini,
-- jadi hak diberikan eksplisit dan seminimal mungkin. RLS di atas tetap berlaku.

grant usage on schema public to anon, authenticated;

grant select on public.questions to anon;
grant select, insert, update, delete on public.questions to authenticated;
grant select, insert, update, delete on public.materials to authenticated;
grant select, insert, delete on public.parent_children to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select, insert on public.test_attempts to authenticated;

revoke execute on function public.admin_set_role(uuid, text) from public, anon;
revoke execute on function public.admin_set_level(uuid, int) from public, anon;
grant execute on function public.admin_set_role(uuid, text) to authenticated;
grant execute on function public.admin_set_level(uuid, int) to authenticated;

-- ============== ADMIN PERTAMA (jalankan manual, sekali) ==============
-- 1) Daftar akun lewat situs dan konfirmasi emailnya.
-- 2) Di SQL Editor, jalankan (ganti emailnya):
--    update public.profiles set role = 'admin'
--    where id = (select id from auth.users where email = 'emailmu@contoh.com');
