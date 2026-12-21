// Produk untuk halaman penjualan /printable/<slug>. Satu objek = satu halaman.
// Mengganti isi di sini cukup untuk mengubah halaman. Menambah produk = menambah objek baru.
//
// Cara beli: isi `checkoutUrl` dengan tautan halaman checkout di platform (Scalev, Mayar, Lynk.id, dll).
// Selama kosong, tombol beli memakai WhatsApp admin sebagai cadangan.
//
// PENTING: semua teks di bawah adalah CONTOH. Ganti dengan data asli dari klien, lalu ubah draft ke false.
export const PRODUCTS = [
  {
    slug: "english-for-kids",
    draft: true,
    name: "[Nama Produk]",
    pre: "Anak merasa belajar",
    headline: "Bahasa Inggris itu BEBAN?",
    painTitle: "Apakah parents pernah mengalami ini?",
    pains: ["[Keluhan 1, contoh: anak cepat bosan saat belajar]", "[Keluhan 2]", "[Keluhan 3]", "[Keluhan 4]"],
    empathy: "Kalau iya, parents tidak sendiri. [Satu paragraf empati tentang masalah yang sama.]",
    introLead: "Tapi, gimana caranya?",
    intro: "Kenalkan [Nama Produk]. [Satu kalimat tentang apa produk ini dan untuk siapa.]",
    includesTitle: "Apa saja yang didapatkan?",
    includes: ["[Isi produk 1, contoh: jumlah halaman atau materi]", "[Isi produk 2]", "[Isi produk 3]", "[Isi produk 4]", "[Panduan untuk orang tua]"],
    formatNote: "Produk digital berupa file PDF siap cetak, dikirim lewat email. Tidak ada barang fisik yang dikirim.",
    benefitsTitle: "Apa saja manfaatnya?",
    benefits: ["[Manfaat 1]", "[Manfaat 2]", "[Manfaat 3]"],
    howTo: "Tinggal download dan print!",
    priceTitle: "Berapa investasinya?",
    priceFrom: "mulai dari",
    price: "Rp [harga]",
    closing: "Tunggu apa lagi? [Kalimat ajakan penutup.]",
    cta: "Dapatkan Produknya!",
    checkoutUrl: "",
    waMessage: "Halo admin Englizilla, saya mau beli [Nama Produk].",
  },
];
export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
