import { supabase, hasBackend } from "./supabase";

// Baris database -> bentuk yang dipakai tampilan tes.
const toQuestion = (r) => ({ id: r.id, level: r.level_n, q: r.prompt, o: r.options, a: r.answer_index, why: [r.explanation_id || "", r.explanation_en || ""] });

export async function loadPlacementPool() {
  if (!hasBackend) return null;
  const { data, error } = await supabase.from("questions").select("id, level_n, prompt, options, answer_index, explanation_id, explanation_en")
    .eq("kind", "placement").eq("published", true);
  return error ? null : data.map(toQuestion);
}

// ---- Panel staf: kelola bank soal (dibatasi RLS: hanya admin/guru) ----
export const KINDS = { placement: ["Placement test", "Placement test"], unit: ["Tes unit", "Unit test"], level_test: ["Tes level", "Level test"] };
const COLS = "id, kind, level_n, unit_n, skill, prompt, options, answer_index, explanation_id, explanation_en, published";

export async function listQuestions() {
  const { data, error } = await supabase.from("questions").select(COLS).order("level_n").order("id");
  if (error) throw error;
  return data;
}
export async function saveQuestion(q) {
  const row = { kind: q.kind, level_n: q.level_n, unit_n: q.kind === "unit" ? q.unit_n : null, prompt: q.prompt.trim(), options: q.options.map((o) => o.trim()),
    answer_index: q.answer_index, explanation_id: q.explanation_id.trim(), explanation_en: q.explanation_en.trim(), published: q.published };
  const { error } = q.id ? await supabase.from("questions").update(row).eq("id", q.id) : await supabase.from("questions").insert(row);
  if (error) throw error;
}
export async function setPublished(id, published) {
  const { error } = await supabase.from("questions").update({ published }).eq("id", id);
  if (error) throw error;
}
export async function deleteQuestion(id) {
  const { error } = await supabase.from("questions").delete().eq("id", id);
  if (error) throw error;
}
