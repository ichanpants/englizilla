import { useState } from "react";
import { DEMO_USER } from "../config";
import { useL } from "../i18n";
import { hasBackend } from "../lib/supabase";
import { signIn, signUpParent } from "../lib/auth";
import { Icon } from "../components/ui/Icon";
import { Mascot3D } from "../components/ui/Brand";
import { Btn } from "../components/ui/Btn";
import { PublicNav } from "../components/PublicNav";

const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-4 py-3 font-bold text-ink focus:border-brand";

export function Login({ go, onLogin }) {
  const { t } = useL();
  const [role, setRole] = useState("student");           // student | parent (parent = orang tua, guru, admin)
  const [mode, setMode] = useState("login");             // login | register
  const [name, setName] = useState("");
  const [u, setU] = useState(hasBackend ? "" : DEMO_USER);
  const [p, setP] = useState(hasBackend ? "" : "demo1234");
  const [msg, setMsg] = useState(null);                  // { tone: "err" | "ok", text }
  const [busy, setBusy] = useState(false);
  const [agree, setAgree] = useState(false);
  const [shake, setShake] = useState(0);
  const student = role === "student";
  const register = mode === "register" && !student;
  const fail = (text) => { setMsg({ tone: "err", text }); setShake((s) => s + 1); };

  const submit = async (e) => {
    e.preventDefault();
    if (!u.trim() || !p.trim() || (register && !name.trim())) return fail(register ? t("Lengkapi nama, email, dan kata sandi dulu, ya.", "Please fill in your name, email, and password.") : t("Isi Nomor Induk dan kata sandi dulu, ya.", "Please enter your ID and password."));
    if (!hasBackend) return onLogin(role);
    if (register && !agree) return fail(t("Centang persetujuan Kebijakan Privasi dulu, ya.", "Please accept the Privacy Policy first."));
    if (register && p.length < 8) return fail(t("Kata sandi minimal 8 karakter.", "Password must be at least 8 characters."));
    setBusy(true); setMsg(null);
    if (register) {
      const { error, needsConfirm } = await signUpParent(name, u, p);
      setBusy(false);
      if (error) return fail(error.message.includes("registered") ? t("Email ini sudah terdaftar. Coba masuk.", "This email is already registered. Try signing in.") : t("Pendaftaran gagal. Coba lagi sebentar lagi.", "Sign-up failed. Please try again shortly."));
      if (needsConfirm) setMsg({ tone: "ok", text: t("Hampir selesai! Kami kirim tautan konfirmasi ke emailmu. Buka emailnya, lalu masuk di sini.", "Almost done! We sent a confirmation link to your email. Open it, then sign in here.") });
      return;
    }
    const error = await signIn(u, p, student);
    setBusy(false);
    if (error) return fail(error.message.toLowerCase().includes("confirm") ? t("Email belum dikonfirmasi. Cek kotak masuk emailmu.", "Email not confirmed yet. Check your inbox.") : t("Nomor Induk/email atau kata sandi salah.", "Wrong Student ID/email or password."));
    onLogin(role);
  };

  const roles = [{ id: "student", t: t("Siswa"), i: "cap" }, { id: "parent", t: t("Orang Tua / Guru", "Parent / Teacher"), i: "heart" }];
  return (
    <div className="min-h-screen bg-cream dots">
      <PublicNav go={go} active="login" />
      <main className="max-w-md mx-auto px-4 py-8 sm:py-12">
        <div className="text-center"><Mascot3D className="w-28 h-28 mx-auto" /><h1 className="font-display font-bold text-forest text-4xl mt-1">{register ? t("Daftar akun orang tua", "Create a parent account") : t("Selamat datang!")}</h1><p className="font-semibold text-ink/70 mt-1">{t("Masuk untuk lanjut belajar atau memantau progres.")}</p></div>
        <form onSubmit={submit} className="card p-5 sm:p-6 mt-6" key={shake} style={shake ? { animation: "shake .35s" } : undefined} noValidate>
          <fieldset>
            <legend className="font-display font-semibold text-forest mb-2">{t("Saya masuk sebagai")}</legend>
            <div className="grid grid-cols-2 gap-3" role="radiogroup">
              {roles.map((r) => (
                <button type="button" key={r.id} role="radio" aria-checked={role === r.id} onClick={() => { setRole(r.id); setMsg(null); if (r.id === "student") setMode("login"); }}
                  className={`chip rounded-2xl border-2 p-3 flex flex-col items-center gap-1 font-display font-semibold text-center transition ${role === r.id ? "bg-brand text-white border-forest shadow-[0_4px_0_0_#0B6B3A] -translate-y-0.5" : "bg-white text-forest border-forest/15 shadow-[0_4px_0_0_#D3E8DA]"}`}>
                  <Icon n={r.i} className="w-7 h-7" />{r.t}
                </button>
              ))}
            </div>
          </fieldset>
          {register && <>
            <label htmlFor="lg-name" className="block mt-5 font-display font-semibold text-forest">{t("Nama lengkap", "Full name")}</label>
            <input id="lg-name" value={name} onChange={(e) => { setName(e.target.value); setMsg(null); }} autoComplete="name" className={field} />
          </>}
          <label htmlFor="lg-user" className="block mt-5 font-display font-semibold text-forest">{student ? t("Nomor Induk Siswa", "Student ID") : register ? t("Email") : t("Email atau username", "Email or username")}</label>
          <input id="lg-user" type={student || !register ? "text" : "email"} value={u} onChange={(e) => { setU(e.target.value); setMsg(null); }} autoComplete={student ? "username" : "email"} autoCapitalize={student ? "characters" : "none"} placeholder={student ? "EZ0001" : ""} className={field} />
          <label htmlFor="lg-pass" className="block mt-4 font-display font-semibold text-forest">{t("Kata sandi")}</label>
          <input id="lg-pass" type="password" value={p} onChange={(e) => { setP(e.target.value); setMsg(null); }} autoComplete={register ? "new-password" : "current-password"} className={field} />
          {register && (
            <label className="mt-4 flex items-start gap-2.5 text-sm font-bold text-ink/80">
              <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setMsg(null); }} className="mt-0.5 w-5 h-5 accent-[#00B159] shrink-0" />
              <span>{t("Saya setuju dengan", "I agree to the")}{" "}<button type="button" onClick={() => go("privacy")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Kebijakan Privasi", "Privacy Policy")}</button>{t(" dan mendaftarkan data anak saya untuk keperluan belajar.", " and register my child's data for learning purposes.")}</span>
            </label>
          )}
          {msg && <p className={`mt-3 text-sm font-extrabold ${msg.tone === "ok" ? "text-forest" : "text-[#B8470A]"}`} role={msg.tone === "ok" ? "status" : "alert"}>{msg.text}</p>}
          <Btn tone="orange" size="lg" type="submit" disabled={busy} className="w-full mt-6">{busy ? t("Tunggu sebentar…", "One moment…") : register ? t("Daftar", "Sign up") : t("Masuk")}</Btn>
          {!hasBackend && <p className="mt-4 text-center text-sm font-bold text-forest/60">{t("Mode demo: data sudah terisi, tinggal tekan Masuk.")}</p>}
          {hasBackend && student && (
            <div className="mt-4 text-center text-sm font-bold text-forest/70 grid gap-1">
              <p>{t("Siswa lama belum punya Nomor Induk?", "Current student without a Student ID?")}{" "}<button type="button" onClick={() => go("register")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Registrasi ulang", "Re-register")}</button></p>
              <p>{t("Lupa nomor atau kata sandi? Tanya admin lewat WhatsApp.", "Forgot your ID or password? Ask the admin on WhatsApp.")}</p>
            </div>
          )}
          {hasBackend && !student && (
            <p className="mt-4 text-center text-sm font-bold text-forest/70">
              {register ? t("Sudah punya akun?", "Already have an account?") : t("Orang tua baru?", "New parent?")}{" "}
              <button type="button" onClick={() => { setMode(register ? "login" : "register"); setMsg(null); }} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{register ? t("Masuk", "Sign in") : t("Daftar di sini", "Sign up here")}</button>
            </p>
          )}
        </form>
        <p className="text-center mt-5"><button onClick={() => go("test")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Belum punya akun? Coba placement test gratis")}</button></p>
      </main>
    </div>
  );
}
