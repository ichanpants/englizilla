export const STORE_KEY = "englizilla-proto-v3";
export const DEMO_USER = "kayla.demo";

/* Nomor WhatsApp admin: GANTI dengan nomor asli (format internasional tanpa +, contoh 6281234567890) */
export const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || "6282131661631";
export const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// Media sosial. Baru Instagram yang ada; Facebook dan TikTok sementara diarahkan ke Instagram.
// TODO: ganti FACEBOOK_URL dan TIKTOK_URL kalau akun aslinya sudah ada.
export const INSTAGRAM_URL = "https://www.instagram.com/englizilla_id/";
export const FACEBOOK_URL = INSTAGRAM_URL;
export const TIKTOK_URL = INSTAGRAM_URL;

// Perizinan lembaga (tampil di footer).
export const LKP_LABEL = ["LKP Pendidikan Bahasa Inggris Tersertifikasi Resmi", "Officially Certified English Language Course Institution"];
export const SK_DIKNAS = "SK Diknas 503.421/451/PENDIK/4309.13/2023";
export const PRIVACY_UPDATED = ["18 Desember 2026", "December 18, 2026"];
