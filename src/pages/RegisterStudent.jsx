import { useState } from "react";
import { useL } from "../i18n";
import { hasBackend } from "../lib/supabase";
import { registerStudent, signIn } from "../lib/auth";
import { Mascot3D } from "../components/ui/Brand";
import { Btn } from "../components/ui/Btn";
import { PublicNav } from "../components/PublicNav";

const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-4 py-3 font-bold text-ink focus:border-brand";

export function RegisterStudent({ go, onLogin }) {
  const { t } = useL();
  const [name, setName] = useState("");
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(0);
  const [done, setDone] = useState(null);            // { nis } setelah berhasil
  const fail = (m) => { setErr(m); setShake((s) => s + 1); };

  const submit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 3) return fail(t("Tulis nama lengkap dulu, ya.", "Please enter your full name."));
    if (p1.length < 8) return fail(t("Kata sandi minimal 8 karakter.", "Password must be at least 8 characters."));
    if (p1 !== p2) return fail(t("Kata sandi dan pengulangannya belum sama.", "The two passwords do not match."));
    if (!agree) return fail(t("Centang persetujuan Kebijakan Privasi dulu, ya.", "Please accept the Privacy Policy first."));
    setBusy(true); setErr("");
    const r = await registerStudent(name, p1);
    setBusy(false);
    if (r.error) return fail(r.error.includes("terlalu banyak") ? t("Banyak yang mendaftar sekarang. Coba lagi beberapa menit lagi.", "Many people are signing up right now. Please try again in a few minutes.") : t("Registrasi belum berhasil. Coba lagi, atau tanya admin lewat WhatsApp.", "Sign-up did not work. Please try again, or ask the admin on WhatsApp."));
    setDone({ nis: r.nis });
  };
  const enter = async () => {
    setBusy(true);
    const error = await signIn(done.nis, p1, true);
    setBusy(false);
    if (error) return go("login");
    onLogin("student");
  };

  return (
    <div className="min-h-screen bg-cream dots">
      <PublicNav go={go} active="register" />
      <main className="max-w-md mx-auto px-4 py-8 sm:py-12">
        {!hasBackend ? (
          <div className="card p-6 text-center"><p className="font-bold text-ink/80">{t("Registrasi belum tersedia di mode demo.", "Registration is not available in demo mode.")}</p></div>
        ) : done ? (
          <div className="card p-6 sm:p-8 text-center pop">
            <Mascot3D className="w-28 h-28 mx-auto" />
            <h1 className="font-display font-bold text-forest text-3xl mt-1">{t("Registrasi berhasil!", "You're registered!")}</h1>
            <p className="font-semibold text-ink/70 mt-2">{t("Ini Nomor Induk Siswa kamu. Dipakai untuk masuk, jadi catat dan simpan baik-baik.", "This is your Student ID. You use it to sign in, so write it down and keep it safe.")}</p>
            <p className="mt-4 inline-block rounded-2xl bg-mint border-2 border-forest/15 px-6 py-3 font-display font-bold text-forest text-5xl tracking-wider" aria-label={t("Nomor Induk Siswa", "Student ID")}>{done.nis}</p>
            <p className="mt-3 text-sm font-bold text-ink/60">{t("Tips: foto atau screenshot layar ini.", "Tip: take a photo or screenshot of this screen.")}</p>
            <Btn tone="orange" size="lg" className="w-full mt-6" onClick={enter} disabled={busy}>{busy ? t("Tunggu sebentar…", "One moment…") : t("Masuk dan mulai belajar", "Sign in and start learning")}</Btn>
          </div>
        ) : (
          <>
            <div className="text-center"><Mascot3D className="w-28 h-28 mx-auto" /><h1 className="font-display font-bold text-forest text-4xl mt-1">{t("Registrasi Ulang Siswa/i", "Student Re-registration")}</h1><p className="font-semibold text-ink/70 mt-1">{t("Khusus siswa/i yang sudah terdaftar les di Englizilla. Kamu akan mendapat Nomor Induk Siswa, contoh EZ0001. Belum daftar les? Daftar lewat WhatsApp admin.", "For students already enrolled at Englizilla. You will get a Student ID, for example EZ0001. Not enrolled yet? Sign up via the admin on WhatsApp.")}</p></div>
            <form onSubmit={submit} className="card p-5 sm:p-6 mt-6" key={shake} style={shake ? { animation: "shake .35s" } : undefined} noValidate>
              <label htmlFor="rg-name" className="block font-display font-semibold text-forest">{t("Nama lengkap", "Full name")}</label>
              <input id="rg-name" value={name} onChange={(e) => { setName(e.target.value); setErr(""); }} autoComplete="name" className={field} />
              <label htmlFor="rg-p1" className="block mt-4 font-display font-semibold text-forest">{t("Buat kata sandi", "Create a password")}</label>
              <input id="rg-p1" type="password" value={p1} onChange={(e) => { setP1(e.target.value); setErr(""); }} autoComplete="new-password" className={field} />
              <p className="mt-1 text-sm font-bold text-ink/55">{t("Minimal 8 karakter.", "At least 8 characters.")}</p>
              <label htmlFor="rg-p2" className="block mt-3 font-display font-semibold text-forest">{t("Ulangi kata sandi", "Repeat the password")}</label>
              <input id="rg-p2" type="password" value={p2} onChange={(e) => { setP2(e.target.value); setErr(""); }} autoComplete="new-password" className={field} />
              <label className="mt-5 flex items-start gap-2.5 text-sm font-bold text-ink/80">
                <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setErr(""); }} className="mt-0.5 w-5 h-5 accent-[#00B159] shrink-0" />
                <span>{t("Saya (atau orang tua/wali saya) setuju dengan", "I (or my parent/guardian) agree to the")}{" "}<button type="button" onClick={() => go("privacy")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Kebijakan Privasi", "Privacy Policy")}</button>.</span>
              </label>
              {err && <p className="mt-3 text-sm font-extrabold text-[#B8470A]" role="alert">{err}</p>}
              <Btn tone="orange" size="lg" type="submit" disabled={busy} className="w-full mt-6">{busy ? t("Tunggu sebentar…", "One moment…") : t("Daftar dan dapatkan Nomor Induk", "Sign up and get my Student ID")}</Btn>
            </form>
            <p className="text-center mt-5"><button onClick={() => go("login")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Sudah punya Nomor Induk? Masuk", "Already have a Student ID? Sign in")}</button></p>
          </>
        )}
      </main>
    </div>
  );
}
