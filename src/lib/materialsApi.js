import { supabase } from "./supabase";

export const SKILL_NAMES = { reading: ["Membaca", "Reading"], listening: ["Menyimak", "Listening"], speaking: ["Berbicara", "Speaking"], writing: ["Menulis", "Writing"], grammar: ["Tata bahasa", "Grammar"] };
const COLS = "id, level_n, unit_n, skill, title, body, file_url, published";

export async function listMaterials(level) {
  let q = supabase.from("materials").select(COLS).order("level_n").order("unit_n", { nullsFirst: true }).order("id");
  if (level) q = q.eq("level_n", level).eq("published", true);
  const { data, error } = await q;
  if (error) throw error;
  return data;
}
export async function saveMaterial({ id, ...row }) {
  const { error } = id ? await supabase.from("materials").update(row).eq("id", id) : await supabase.from("materials").insert(row);
  if (error) throw error;
}
export async function deleteMaterial(id) {
  const { error } = await supabase.from("materials").delete().eq("id", id);
  if (error) throw error;
}
