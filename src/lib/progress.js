import { supabase } from "./supabase";
import { CUR } from "../data/levels";
import { UNITS } from "../data/curriculum";

const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

// Ambil progres seorang siswa dari database dan ubah ke bentuk yang dipakai dashboard.
export async function loadProgress(userId) {
  const [prog, log] = await Promise.all([
    supabase.from("lesson_progress").select("unit_n, lessons_done").eq("user_id", userId).eq("level_n", CUR.n),
    supabase.from("lesson_log").select("unit_n, lesson_idx, score, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(200),
  ]);
  if (prog.error || log.error) throw new Error("load");
  const lessons = UNITS.map((_, i) => prog.data.find((r) => r.unit_n === i + 1)?.lessons_done || 0);
  const rows = log.data;
  const scores = rows.slice(0, 8).reverse().map((r) => {
    const dt = new Date(r.created_at);
    return { u: r.unit_n - 1, l: r.lesson_idx, s: r.score, d: [dt.toLocaleDateString("id-ID", { day: "numeric", month: "short" }), dt.toLocaleDateString("en-US", { month: "short", day: "numeric" })] };
  });
  const days = new Set(rows.map((r) => dayKey(new Date(r.created_at))));
  const now = new Date();
  const todayDone = days.has(dayKey(now));
  // Hari beruntun: hitung mundur dari hari ini (atau kemarin bila hari ini belum belajar).
  let streak = 0; const c = new Date(now); if (!todayDone) c.setDate(c.getDate() - 1);
  while (days.has(dayKey(c))) { streak++; c.setDate(c.getDate() - 1); }
  // Minggu ini, mulai Senin.
  const todayIdx = (now.getDay() + 6) % 7;
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(now); d.setDate(now.getDate() - todayIdx + i); return days.has(dayKey(d)) ? 1 : 0; });
  return { lessons, scores, todayDone, streak, week, todayIdx };
}

export async function recordLesson(unitIdx, lessonIdx, score) {
  const { error } = await supabase.rpc("record_lesson", { p_level: CUR.n, p_unit: unitIdx + 1, p_lesson: lessonIdx, p_score: score });
  if (error) throw error;
}

// Anak yang tertaut ke orang tua ini (boleh lebih dari satu).
export async function loadChildren(parentId) {
  const { data: links, error } = await supabase.from("parent_children").select("child_id").eq("parent_id", parentId);
  if (error) throw error;
  if (!links.length) return [];
  const { data, error: e2 } = await supabase.from("profiles").select("id, full_name, nis").in("id", links.map((l) => l.child_id));
  if (e2) throw e2;
  return data;
}
