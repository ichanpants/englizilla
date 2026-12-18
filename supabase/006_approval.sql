-- Englizilla: migrasi 006 - persetujuan admin untuk akun siswa baru. Aman diulang.
-- Akun yang sudah ada tetap aktif (approved = true). Akun siswa dari pendaftaran mandiri berstatus menunggu.

alter table public.profiles add column if not exists approved boolean not null default true;

create or replace function public.register_student(p_name text, p_password text) returns text
language plpgsql security definer set search_path = public, extensions, auth as $$
declare
  nm text := btrim(coalesce(p_name, ''));
  n bigint; v_nis text; em text; uid uuid := gen_random_uuid();
begin
  if char_length(nm) < 3 or char_length(nm) > 80 then raise exception 'nama tidak valid'; end if;
  if char_length(coalesce(p_password, '')) < 8 or char_length(p_password) > 72 then raise exception 'kata sandi tidak valid'; end if;
  if (select count(*) from public.profiles where role = 'student' and created_at > now() - interval '10 minutes') >= 40 then
    raise exception 'terlalu banyak pendaftaran, coba lagi nanti';
  end if;

  n := nextval('public.nis_seq');
  v_nis := 'EZ' || case when n < 10000 then lpad(n::text, 4, '0') else n::text end;
  em := lower(v_nis) || '@murid.englizilla.id';

  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change,
    email_change_token_current, phone_change, phone_change_token, reauthentication_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em,
    crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('full_name', nm), now(), now(),
    '', '', '', '', '', '', '', '');
  insert into auth.identities (id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true),
    'email', uid::text, now(), now(), now());

  -- Profil dibuat otomatis oleh trigger handle_new_user (peran student karena domain email).
  update public.profiles set nis = v_nis, full_name = nm, approved = false where id = uid;
  return v_nis;
end $$;

revoke all on function public.register_student(text, text) from public;
grant execute on function public.register_student(text, text) to anon, authenticated;

create or replace function public.record_lesson(p_level int, p_unit int, p_lesson int, p_score int) returns void
language plpgsql security definer set search_path = public as $$
declare done int;
begin
  if auth.uid() is null then raise exception 'harus login'; end if;
  if not exists (select 1 from public.profiles where id = auth.uid() and role = 'student' and approved) then raise exception 'akun belum disetujui'; end if;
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

-- Admin menyetujui / mencabut persetujuan siswa.
create or replace function public.admin_set_approved(target uuid, ok boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  update public.profiles set approved = ok where id = target and role = 'student';
end $$;
revoke all on function public.admin_set_approved(uuid, boolean) from public, anon;
grant execute on function public.admin_set_approved(uuid, boolean) to authenticated;

-- Admin menolak pendaftaran: hanya akun siswa yang belum disetujui yang bisa dihapus.
create or replace function public.admin_reject_student(target uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  if not exists (select 1 from public.profiles where id = target and role = 'student' and not approved) then
    raise exception 'hanya pendaftaran yang belum disetujui yang bisa ditolak';
  end if;
  delete from auth.users where id = target;
end $$;
revoke all on function public.admin_reject_student(uuid) from public, anon;
grant execute on function public.admin_reject_student(uuid) to authenticated;
