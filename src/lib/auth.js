import { supabase } from "./supabase";

// Murid tidak punya email: username dipetakan ke email internal.
export const STUDENT_DOMAIN = "murid.englizilla.id";
export const usernameToEmail = (u) => `${u.trim().toLowerCase()}@${STUDENT_DOMAIN}`;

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
  const { data, error } = await supabase.from("profiles").select("id, role, full_name, username, level_n").eq("id", userId).maybeSingle();
  return error ? null : data;
}
