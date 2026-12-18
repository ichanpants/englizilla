import { supabase } from "./supabase";

// Murid tidak punya email: username dipetakan ke email internal.
export const STUDENT_DOMAIN = "murid.englizilla.id";
// Nomor Induk Siswa: "EZ" + 4 digit (EZ0001). Diketik longgar ("ez1", "EZ 0001") lalu dirapikan.
export const normalizeNis = (v) => {
  const m = v.trim().toUpperCase().replace(/\s+/g, "").match(/^EZ(\d{1,})$/);
  return m ? `EZ${m[1].length < 4 ? m[1].padStart(4, "0") : m[1]}` : null;
};
export const usernameToEmail = (u) => `${(normalizeNis(u) || u.trim()).toLowerCase()}@${STUDENT_DOMAIN}`;

// Registrasi siswa oleh siswa sendiri. Mengembalikan { nis } atau { error }.
export async function registerStudent(fullName, password) {
  const { data, error } = await supabase.rpc("register_student", { p_name: fullName, p_password: password });
  if (error) return { error: error.message };
  return { nis: data };
}

export const STAFF_ROLES = ["admin", "teacher"];

// Tab orang tua/guru menerima email lengkap, atau username saja (dilengkapi @englizilla.id untuk akun internal).
export const STAFF_DOMAIN = "englizilla.id";
const toStaffEmail = (v) => { const x = v.trim().toLowerCase(); return x.includes("@") ? x : `${x}@${STAFF_DOMAIN}`; };

export async function signIn(identifier, password, isStudent) {
  const email = isStudent ? usernameToEmail(identifier) : toStaffEmail(identifier);
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return error;
}

export async function signUpParent(name, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: { data: { full_name: name.trim() }, emailRedirectTo: window.location.origin + import.meta.env.BASE_URL },
  });
  return { error, needsConfirm: !error && !data.session };
}

export const signOut = () => supabase.auth.signOut();

export async function fetchProfile(userId) {
  const { data, error } = await supabase.from("profiles").select("id, role, full_name, username, nis, level_n, approved").eq("id", userId).maybeSingle();
  return error ? null : data;
}
