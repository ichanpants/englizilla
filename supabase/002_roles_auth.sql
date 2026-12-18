-- Englizilla: migrasi 002 - peran guru, daftar email admin, pendaftaran otomatis per peran.
-- Jalankan sekali di Supabase SQL Editor (setelah schema.sql). Aman dijalankan ulang.

-- Peran baru: teacher (guru)
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('student', 'parent', 'teacher', 'admin'));

-- Email yang otomatis jadi admin saat mendaftar. Tambah admin baru cukup insert baris di sini.
create table if not exists public.admin_emails (
  email text primary key check (email = lower(email))
);
alter table public.admin_emails enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'teacher'))
$$;

drop policy if exists ae_admin_all on public.admin_emails;
create policy ae_admin_all on public.admin_emails for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
grant select, insert, delete on public.admin_emails to authenticated;

-- Pendaftaran: peran ditentukan server, TIDAK dari data yang dikirim pendaftar.
--  * email di admin_emails      -> admin
--  * email @murid.englizilla.id -> student (username = bagian sebelum @)
--  * selain itu                 -> parent
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  em text := lower(coalesce(new.email, ''));
  r  text := 'parent';
  un text := null;
begin
  if exists (select 1 from public.admin_emails where email = em) then
    r := 'admin';
  elsif em like '%@murid.englizilla.id' then
    r := 'student';
    un := split_part(em, '@', 1);
  end if;
  insert into public.profiles (id, role, full_name, username)
  values (new.id, r, coalesce(new.raw_user_meta_data ->> 'full_name', ''), un)
  on conflict (id) do nothing;
  return new;
end $$;

create or replace function public.admin_set_role(target uuid, new_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  if new_role not in ('student', 'parent', 'teacher', 'admin') then raise exception 'peran tidak dikenal'; end if;
  update public.profiles set role = new_role where id = target;
end $$;

-- Kebijakan: guru dan admin (staff) boleh melihat semua murid dan mengelola soal/materi.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_staff() or public.is_parent_of(id));

drop policy if exists pc_select on public.parent_children;
create policy pc_select on public.parent_children for select to authenticated
  using (parent_id = auth.uid() or child_id = auth.uid() or public.is_staff());

drop policy if exists q_admin_all on public.questions;
drop policy if exists q_staff_all on public.questions;
create policy q_staff_all on public.questions for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists m_admin_all on public.materials;
drop policy if exists m_staff_all on public.materials;
create policy m_staff_all on public.materials for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists lp_select on public.lesson_progress;
create policy lp_select on public.lesson_progress for select to authenticated
  using (user_id = auth.uid() or public.is_parent_of(user_id) or public.is_staff());

drop policy if exists ta_select on public.test_attempts;
create policy ta_select on public.test_attempts for select to authenticated
  using (user_id = auth.uid() or public.is_parent_of(user_id) or public.is_staff());

-- Admin pertama dan seterusnya (tambah baris lain untuk admin tambahan):
insert into public.admin_emails (email) values ('mochtarichan@gmail.com') on conflict do nothing;
