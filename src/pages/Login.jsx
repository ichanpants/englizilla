import { useState } from "react";
import { DEMO_USER } from "../config";
import { useL } from "../i18n";
import { Icon } from "../components/ui/Icon";
import { Mascot3D } from "../components/ui/Brand";
import { Btn } from "../components/ui/Btn";
import { PublicNav } from "../components/PublicNav";

export function Login({ go, onLogin }) {
  const { t } = useL();
  const [role, setRole] = useState("student");
  const [u, setU] = useState(DEMO_USER), [p, setP] = useState("demo1234"), [err, setErr] = useState(false), [shake, setShake] = useState(0);
  const submit = (e) => {
    e.preventDefault();
    if (!u.trim() || !p.trim()) { setErr(true); setShake((s) => s + 1); return; }
    onLogin(role);
  };
  const roles = [{ id: "student", t: t("Siswa"), i: "cap" }, { id: "parent", t: t("Orang Tua"), i: "heart" }];
  const roleName = role === "student" ? t("Siswa") : t("Orang Tua");
  return (
    <div className="min-h-screen bg-cream dots">
      <PublicNav go={go} active="login" />
      <main className="max-w-md mx-auto px-4 py-8 sm:py-12">
        <div className="text-center"><Mascot3D className="w-28 h-28 mx-auto" /><h1 className="font-display font-bold text-forest text-4xl mt-1">{t("Selamat datang!")}</h1><p className="font-semibold text-ink/70 mt-1">{t("Masuk untuk lanjut belajar atau memantau progres.")}</p></div>
        <form onSubmit={submit} className="card p-5 sm:p-6 mt-6" key={shake} style={shake ? { animation: "shake .35s" } : undefined} noValidate>
          <fieldset>
            <legend className="font-display font-semibold text-forest mb-2">{t("Saya masuk sebagai")}</legend>
            <div className="grid grid-cols-2 gap-3" role="radiogroup">
              {roles.map((r) => (
                <button type="button" key={r.id} role="radio" aria-checked={role === r.id} onClick={() => setRole(r.id)}
                  className={`chip rounded-2xl border-2 p-3 flex flex-col items-center gap-1 font-display font-semibold transition ${role === r.id ? "bg-brand text-white border-forest shadow-[0_4px_0_0_#0B6B3A] -translate-y-0.5" : "bg-white text-forest border-forest/15 shadow-[0_4px_0_0_#D3E8DA]"}`}>
                  <Icon n={r.i} className="w-7 h-7" />{r.t}
                </button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="lg-user" className="block mt-5 font-display font-semibold text-forest">{role === "student" ? t("Username siswa") : t("Email orang tua")}</label>
          <input id="lg-user" value={u} onChange={(e) => { setU(e.target.value); setErr(false); }} autoComplete="username" className="mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-4 py-3 font-bold text-ink focus:border-brand" />
          <label htmlFor="lg-pass" className="block mt-4 font-display font-semibold text-forest">{t("Kata sandi")}</label>
          <input id="lg-pass" type="password" value={p} onChange={(e) => { setP(e.target.value); setErr(false); }} autoComplete="current-password" className="mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-4 py-3 font-bold text-ink focus:border-brand" />
          {err && <p className="mt-3 text-sm font-extrabold text-[#B8470A]" role="alert">{t("Isi username dan kata sandi dulu, ya.")}</p>}
          <Btn tone="orange" size="lg" type="submit" className="w-full mt-6">{t("Masuk sebagai")} {roleName}</Btn>
          <p className="mt-4 text-center text-sm font-bold text-forest/60">{t("Mode demo: data sudah terisi, tinggal tekan Masuk.")}</p>
        </form>
        <p className="text-center mt-5"><button onClick={() => go("test")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Belum punya akun? Coba placement test gratis")}</button></p>
      </main>
    </div>
  );
}

