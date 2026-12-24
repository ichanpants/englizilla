import { supabase, hasBackend } from "./supabase";

const COLS = "id, slug, name, published, banner_url, checkout_url, data";

export async function fetchProduct(slug) {
  if (!hasBackend) return null;
  const { data, error } = await supabase.from("products").select(COLS).eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data;
}
export async function listProducts(onlyPublished) {
  if (!hasBackend) return [];
  let q = supabase.from("products").select(COLS).order("id");
  if (onlyPublished) q = q.eq("published", true);
  const { data, error } = await q;
  if (error) throw error;
  return data;
}
export async function saveProduct({ id, ...row }) {
  const { error } = id ? await supabase.from("products").update(row).eq("id", id) : await supabase.from("products").insert(row);
  if (error) throw error;
}
export async function deleteProduct(id) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}
// Alamat publik halaman produk (dipakai untuk iklan).
export const productUrl = (slug) => `${window.location.origin}${import.meta.env.BASE_URL}printable/?p=${slug}`;
