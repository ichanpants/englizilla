import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_KEY;

// Tanpa konfigurasi, aplikasi tetap jalan dalam mode demo (data contoh di browser).
export const hasBackend = Boolean(url && key);
export const supabase = hasBackend ? createClient(url, key) : null;
