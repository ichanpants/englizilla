-- Englizilla: migrasi 007 - produk (halaman penjualan), penyimpanan file, dan akses materi. Aman diulang.

create table if not exists public.products (
  id           bigint generated always as identity primary key,
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  name         text not null,
  published    boolean not null default false,
  banner_url   text not null default '',
  checkout_url text not null default '' check (checkout_url = '' or checkout_url ~ '^https://'),
  data         jsonb not null default '{}',
  created_at   timestamptz not null default now()
);
alter table public.products enable row level security;
drop policy if exists pr_read_published on public.products;
create policy pr_read_published on public.products for select to anon, authenticated using (published);
drop policy if exists pr_admin_all on public.products;
create policy pr_admin_all on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.products to anon;
grant select, insert, update, delete on public.products to authenticated;

-- File (gambar, PDF, audio). Bucket publik: siapa pun yang tahu alamat file bisa membukanya.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp','application/pdf','audio/mpeg','audio/mp4','audio/ogg','audio/wav'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists media_staff_select on storage.objects;
create policy media_staff_select on storage.objects for select to authenticated using (bucket_id = 'media' and public.is_staff());
drop policy if exists media_staff_insert on storage.objects;
create policy media_staff_insert on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_staff());
drop policy if exists media_staff_delete on storage.objects;
create policy media_staff_delete on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_staff());

-- Materi hanya untuk siswa yang sudah disetujui, sampai level-nya sendiri (staf lewat m_staff_all).
drop policy if exists m_read_published on public.materials;
create policy m_read_published on public.materials for select to authenticated
  using (published and exists (select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'student' and p.approved and materials.level_n <= p.level_n));

-- Halaman contoh pertama (banner dari klien, teks masih contoh).
insert into public.products (slug, name, published, banner_url, data) values (
  'english-for-kids', '[Nama Produk]', true, '/assets/banner-printable.webp',
  '{"preview": true, "pre": "Anak merasa belajar", "headline": "Bahasa Inggris itu BEBAN?",
    "painTitle": "Apakah parents pernah mengalami ini?", "pains": ["[Keluhan 1]", "[Keluhan 2]", "[Keluhan 3]"],
    "empathy": "Kalau iya, parents tidak sendiri.", "introLead": "Tapi, gimana caranya?", "intro": "Kenalkan [Nama Produk].",
    "includesTitle": "Apa saja yang didapatkan?", "includes": ["[Isi produk 1]", "[Isi produk 2]", "[Isi produk 3]"],
    "formatNote": "Produk digital berupa file PDF siap cetak, dikirim lewat email. Tidak ada barang fisik yang dikirim.",
    "benefitsTitle": "Apa saja manfaatnya?", "benefits": ["[Manfaat 1]", "[Manfaat 2]"], "howTo": "Tinggal download dan print!",
    "priceTitle": "Berapa investasinya?", "priceFrom": "mulai dari", "price": "Rp [harga]", "closing": "Tunggu apa lagi?",
    "cta": "Dapatkan Produknya!"}'
) on conflict (slug) do nothing;
