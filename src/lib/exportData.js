import { supabase } from "./supabase";

// Supabase membatasi 1000 baris per permintaan, jadi ambil per halaman.
async function fetchAll(table, select, order) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from(table).select(select).order(order, { ascending: true }).range(from, from + 999);
    if (error) throw error;
    out.push(...data);
    if (data.length < 1000) return out;
  }
}

const KIND = { placement: ["Placement test", "Placement test"], unit: ["Tes unit", "Unit test"], level_test: ["Tes level", "Level test"] };
const head = (v) => ({ value: v, fontWeight: "bold", backgroundColor: "#E8F8EE" });
const txt = (v) => ({ value: v == null || v === "" ? "" : String(v) });
const date = (v) => (v ? { value: new Date(v), format: "dd/mm/yyyy" } : { value: "" });

// Unduh data siswa sebagai Excel (.xlsx): lembar "Siswa" dan "Riwayat Tes".
// Hanya guru/admin yang bisa memuat semua data (dibatasi RLS di database).
export async function exportStudentsXlsx(lang = "id") {
  const L = lang === "en" ? 1 : 0;
  const [profiles, links, progress, attempts] = await Promise.all([
    fetchAll("profiles", "id, role, full_name, username, nis, level_n, approved, created_at", "created_at"),
    fetchAll("parent_children", "parent_id, child_id", "parent_id"),
    fetchAll("lesson_progress", "user_id, lessons_done", "user_id"),
    fetchAll("test_attempts", "user_id, kind, level_n, unit_n, score, total, created_at", "created_at"),
  ]);
  const byId = new Map(profiles.map((p) => [p.id, p]));
  const students = profiles.filter((p) => p.role === "student");
  const parentsOf = (childId) => links.filter((l) => l.child_id === childId).map((l) => byId.get(l.parent_id)?.full_name).filter(Boolean).join(", ");
  const doneOf = (id) => progress.filter((r) => r.user_id === id).reduce((a, r) => a + r.lessons_done, 0);
  const lastTest = (id) => attempts.filter((a) => a.user_id === id).at(-1);

  const H = L ? ["Student ID", "Name", "Username", "Level", "Status", "Parent / guardian", "Registered", "Lessons done", "Last test", "Last test date"] : ["No. Induk", "Nama", "Username", "Level", "Status", "Orang tua / wali", "Tanggal daftar", "Pelajaran selesai", "Tes terakhir", "Tanggal tes terakhir"];
  const sheetStudents = [H.map(head), ...students.map((s) => {
    const lt = lastTest(s.id);
    return [txt(s.nis), txt(s.full_name), txt(s.username), { value: s.level_n }, txt(s.approved ? (L ? "Approved" : "Disetujui") : (L ? "Pending" : "Menunggu")), txt(parentsOf(s.id)), date(s.created_at), { value: doneOf(s.id) }, txt(lt ? `${KIND[lt.kind][L]}: ${lt.score}/${lt.total}` : ""), date(lt?.created_at)];
  })];

  const H2 = L ? ["Student ID", "Name", "Test type", "Level", "Unit", "Score", "Out of", "Percent", "Date"] : ["No. Induk", "Nama", "Jenis tes", "Level", "Unit", "Skor", "Dari", "Persen", "Tanggal"];
  const rows2 = attempts.filter((a) => byId.get(a.user_id)?.role === "student").map((a) => {
    const s = byId.get(a.user_id);
    return [txt(s.nis), txt(s.full_name), txt(KIND[a.kind][L]), a.level_n ? { value: a.level_n } : txt(""), a.unit_n ? { value: a.unit_n } : txt(""), { value: a.score }, { value: a.total }, { value: Math.round((a.score / a.total) * 100) / 100, format: "0%" }, date(a.created_at)];
  });
  const sheetTests = [H2.map(head), ...rows2];

  const { default: writeExcelFile } = await import("write-excel-file/browser");
  const stamp = new Date().toISOString().slice(0, 10);
  await writeExcelFile([
    { sheet: L ? "Students" : "Siswa", data: sheetStudents, columns: [{ width: 12 }, { width: 28 }, { width: 16 }, { width: 8 }, { width: 12 }, { width: 30 }, { width: 14 }, { width: 18 }, { width: 26 }, { width: 20 }] },
    { sheet: L ? "Test history" : "Riwayat Tes", data: sheetTests, columns: [{ width: 12 }, { width: 28 }, { width: 16 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 10 }, { width: 14 }] },
  ]).toFile(`Englizilla-data-siswa-${stamp}.xlsx`);
  return students.length;
}
