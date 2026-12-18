export const STORE_KEY = "englizilla-proto-v3";
export const DEMO_USER = "kayla.demo";

/* Nomor WhatsApp admin: GANTI dengan nomor asli (format internasional tanpa +, contoh 6281234567890) */
export const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || "6282131661631";
export const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
