-- Englizilla: migrasi 004 - registrasi mandiri siswa dengan Nomor Induk (EZ0001, EZ0002, ...).
-- Jalankan sekali di Supabase SQL Editor. Aman diulang.

alter table public.profiles add column if not exists nis text unique;
create sequence if not exists public.nis_seq;

-- Akun uji murid memakai EZ0000 supaya tidak memakan nomor siswa sungguhan.
update public.profiles set nis = 'EZ0000' where username = 'kayla.demo' and nis is null;

-- Registrasi siswa oleh siswa sendiri. Dipanggil tanpa login (anon).
-- Dibuat sebagai fungsi server karena akun siswa memakai email internal <nis>@murid.englizilla.id
-- yang tidak bisa menerima email konfirmasi. Validasi dan batas laju dilakukan di sini.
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
  update public.profiles set nis = v_nis, full_name = nm where id = uid;
  return v_nis;
end $$;

revoke all on function public.register_student(text, text) from public;
grant execute on function public.register_student(text, text) to anon, authenticated;

-- Admin mengatur ulang kata sandi pengguna (siswa lupa kata sandi).
create or replace function public.admin_reset_password(target uuid, new_password text) returns void
language plpgsql security definer set search_path = public, extensions, auth as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  if char_length(coalesce(new_password, '')) < 8 or char_length(new_password) > 72 then raise exception 'kata sandi tidak valid'; end if;
  update auth.users set encrypted_password = crypt(new_password, gen_salt('bf')), updated_at = now() where id = target;
end $$;

revoke all on function public.admin_reset_password(uuid, text) from public, anon;
grant execute on function public.admin_reset_password(uuid, text) to authenticated;
