export const SKILLS = [["Membaca", "Reading"], ["Menyimak", "Listening"], ["Berbicara", "Speaking"], ["Menulis", "Writing"], ["Tata bahasa", "Grammar"]];

export const UNITS = [
  { id: 1, title: "Short Stories", sub: ["Mengikuti cerita pendek bergambar", "Following short stories with pictures"] },
  { id: 2, title: "Daily Routines", sub: ["Menceritakan rutinitas dan hobi harian", "Describing daily routines and hobbies"] },
  { id: 3, title: "Hobbies & Free Time", sub: ["Percakapan pertama tentang hal yang kamu suka", "First conversations about what you enjoy"] },
  { id: 4, title: "Notes & Messages", sub: ["Menulis catatan dan pesan singkat", "Writing short notes and messages"] },
  { id: 5, title: "Mover Level Test", sub: ["Tes akhir untuk naik ke level Flyer", "Final test to move up to Flyer"], test: true },
];
export const LESSONS_PER_UNIT = 5;
export const LESSON_NAMES = SKILLS;
export const uName = (u) => (u.test ? u.title : `Unit ${u.id}: ${u.title}`);
export const TOTAL_LESSONS = UNITS.length * LESSONS_PER_UNIT;

export const totalDone = (l) => l.reduce((a, b) => a + b, 0);
export const statusOf = (l, i) => (l[i] >= LESSONS_PER_UNIT ? "done" : i === 0 || l[i - 1] >= LESSONS_PER_UNIT ? "active" : "locked");
export const pointsOf = (l) => totalDone(l) * 25 + 20;
