# Englizilla: catatan serah terima untuk Claude Code

Prototipe saat ini adalah satu file `index.html` (React 18 + Tailwind lewat CDN + Babel di browser, semua gambar tertanam sebagai data URI). Tampilan dan perilakunya harus dipertahankan saat dipindah ke proyek sungguhan.

## Tugas pertama

1. Ubah jadi proyek Vite + React + Tailwind (build normal, tanpa CDN dan tanpa Babel di browser).
2. Pecah jadi komponen: `Home`, `PlacementTest`, `Login`, `Dashboard` (`LearnTab`, `OlympiadTab`, `ParentSummary`), `ClassModal`, UI kecil (`Btn`, `Bar`, `Ring`, `Modal`, `Toasts`, `Confetti`, `Icon`).
3. Pindahkan data ke file sendiri: `QUESTIONS`, `CEFR_LEVELS`, `STAGES`, `UNITS`, `COMP`, `ENG_CLASSES`, `OTHER_CLASSES`, `OTHERS` (leaderboard).
4. Pindahkan teks dua bahasa (ID/EN) ke file terjemahan. Sekarang dipakai pola `t("teks ID", "text EN")`. Bahasa awal mengikuti bahasa browser.
5. Ekstrak gambar dari `ASSETS` (data URI) jadi file di `public/assets`: `LOGO_2D` (dino datar), `MASCOT_3D` (dino 3D), `WORDMARK` (tulisan ENGLIZILLA hijau tua), `LOCKUP_WHITE` (logo putih untuk latar hijau).
6. Jalankan dev server dan bandingkan dengan `index.html` asli. Hasilnya harus sama.

## Yang masih placeholder

- `WA_NUMBER = "62XXXXXXXXXX"`: nomor WhatsApp admin, **wajib diganti** (format 62..., tanpa +). Taruh di satu file konfigurasi atau variabel lingkungan.
- Data siswa "Kayla", skor, XP, leaderboard, tanggal lomba (Spelling Cup 31 Jan 2027), dan countdown adalah data contoh.
- Deskripsi Matematika, Calistung, ESP, dan Bimbingan Materi Sekolah masih draf, klien belum memberi detail.
- Login hanya simulasi. Isi form apa saja lolos. Belum ada akun nyata.
- Progres disimpan di localStorage (kunci `englizilla-proto-v3`). Nanti diganti database.

## Keputusan dari klien

- **Level:** Pre-Starter (Level 0), Starter (Pre-A1), Mover (A1), Flyer (A2), Sprinter (A2), Explorer (B1), Sky Learner (B2).
- **Label jenjang:** Pre-Starter = TK/Preschool. Starter, Mover, Flyer = SD. Sprinter, Explorer, Sky Learner = SMP sampai Kuliah.
- **Struktur tiap level:** 4 unit + 1 tes akhir level. Tiap unit berisi 5 skill: Reading, Listening, Speaking, Writing, Grammar.
- **Lomba per kelas:** Competition Level 1 = Kelas 1–2, 2 = Kelas 3–4, 3 = Kelas 5–6, 4 = Kelas 7–9, 5 = Kelas 10–12.
- **Kelas Bahasa Inggris (3 tombol memanjang):** General English (level Pre-Starter sampai Sky Learner), Exam Preparation (TOEFL & IELTS), ESP. Exam Preparation dan ESP hanya info + formulir pendaftaran yang membuka WhatsApp admin. Materi belajar dari rumah hanya untuk General English.
- **Kelas lain:** Matematika dan Calistung (pendaftaran lewat WhatsApp untuk sekarang).
- **Halaman depan:** ada tombol ke WhatsApp admin.
- **2027:** rencana jual printable (materi, flashcard, mainan edukasi, buku pelajaran, buku cerita). Sekarang baru teaser dengan tombol "Kabari saya".
- Tagline brand: "Bring Out The Best in You!". Fokus audiens: pelajar Indonesia belajar bahasa Inggris. Versi EN untuk menjangkau klien luar negeri.

## Tahap berikutnya (setelah tampilan disetujui)

Backend sungguhan (usulan: Supabase atau Firebase):

- Akun dan peran: siswa, orang tua, admin. Orang tua terhubung ke akun anak.
- Bank soal per level dan skor placement test yang memetakan ke 7 level.
- Tes unit (4 per level) dan tes akhir level, hasilnya tersimpan.
- Progres belajar nyata untuk dashboard siswa dan dashboard orang tua.
- Panel admin untuk soal, materi, level, dan siswa.
- Pendaftaran lomba dan leaderboard dari data nyata.

## Gaya visual (jangan diubah tanpa alasan)

- Warna: hijau `#00B159`, hijau tua `#0B6B3A`, oranye `#F97316`, latar `#F7FBE8` dan `#E8F8EE`.
- Font: Fredoka untuk judul, Nunito untuk isi.
- Tombol "tactile" dengan bayangan bawah solid yang turun saat ditekan, sudut membulat `rounded-2xl` sampai `rounded-3xl`.
- Mobile-first, efek hover kartu memakai properti `translate` supaya tidak bentrok dengan animasi muncul.
