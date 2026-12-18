export const CEFR_LEVELS = [
  { n: 1, id: "Pre-Starter", cefr: "Level 0", focus: ["Huruf, bunyi, dan kata sehari-hari lewat gambar dan permainan.", "First letters, sounds, and everyday words through pictures and play."] },
  { n: 2, id: "Starter", cefr: "Pre-A1", focus: ["Kalimat sederhana tentang aku, rumahku, dan hari di sekolah.", "Simple sentences about me, my home, and my school day."] },
  { n: 3, id: "Mover", cefr: "A1", focus: ["Cerita pendek, rutinitas harian, dan percakapan pertama.", "Short stories, daily routines, and first real conversations."] },
  { n: 4, id: "Flyer", cefr: "A2", focus: ["Teks lebih panjang, peristiwa lampau, dan ekspresi sehari-hari yang percaya diri.", "Longer texts, past events, and confident everyday expression."] },
  { n: 5, id: "Sprinter", cefr: "A2", focus: ["Melatih kelancaran dan ketepatan lewat latihan ala ujian.", "Building fluency and accuracy with exam-style practice."] },
  { n: 6, id: "Explorer", cefr: "B1", focus: ["Membaca mandiri, menyampaikan pendapat, dan menulis terstruktur.", "Independent reading, opinions, and organised writing."] },
  { n: 7, id: "Sky Learner", cefr: "B2", focus: ["Teks kompleks, debat, dan bahasa Inggris akademik untuk masa depan.", "Complex texts, debate, and academic English for the future."] },
];
export const STAGES = [["TK / Preschool", "Preschool"], ["SD", "Elementary school"], ["SMP – Kuliah", "Junior high – University"]];
CEFR_LEVELS.forEach((l) => { l.stage = l.n === 1 ? 0 : l.n <= 4 ? 1 : 2; });
export const CUR = CEFR_LEVELS[2]; // level siswa demo: Mover

export const levelFor = (s) => { const i = s <= 1 ? 0 : s <= 3 ? 1 : s <= 5 ? 2 : s === 6 ? 3 : s === 7 ? 4 : s <= 9 ? 5 : 6; return { ...CEFR_LEVELS[i], tone: i < 2 ? "#F97316" : i < 5 ? "#00B159" : "#0B6B3A" }; };
