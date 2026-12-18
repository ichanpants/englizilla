import { useState, useEffect } from "react";
import { useL } from "../i18n";
import { QUESTIONS, pickPlacement } from "../data/questions";
import { loadPlacementPool } from "../lib/questionsApi";
import { STAGES, levelFor } from "../data/levels";
import { Icon } from "../components/ui/Icon";
import { Mascot3D } from "../components/ui/Brand";
import { Btn } from "../components/ui/Btn";
import { waLink } from "../config";
import { Bar } from "../components/ui/Bar";
import { Confetti } from "../components/ui/Confetti";
import { Ring } from "../components/ui/Ring";
import { PublicNav } from "../components/PublicNav";

export function PlacementTest({ go }) {
  const { t, lang } = useL();
  const [i, setI] = useState(0), [picked, setPicked] = useState(null), [score, setScore] = useState(0), [done, setDone] = useState(false);
  const [pool, setPool] = useState(null), [qs, setQs] = useState(null);
  // Ambil bank soal dari database; bila gagal atau kosong, pakai bank cadangan di aplikasi.
  useEffect(() => { let alive = true; loadPlacementPool().then((p) => { if (alive) { const bank = p && p.length >= 10 ? p : QUESTIONS; setPool(bank); setQs(pickPlacement(bank)); } }); return () => { alive = false; }; }, []);
  const L = lang === "en" ? 1 : 0;
  if (!qs) return <div className="min-h-screen bg-cream"><PublicNav go={go} active="test" /><p className="text-center font-display font-bold text-forest mt-24">{t("Menyiapkan soal…", "Preparing your questions…")}</p></div>;
  const N = qs.length, q = qs[i];
  const choose = (k) => { if (picked !== null) return; setPicked(k); if (k === q.a) setScore((s) => s + 1); };
  const next = () => { if (i + 1 >= N) setDone(true); else { setI(i + 1); setPicked(null); } };
  const retry = () => { setQs(pickPlacement(pool)); setI(0); setPicked(null); setScore(0); setDone(false); };
  const lv = levelFor(score);
  return (
    <div className="min-h-screen bg-cream">
      <PublicNav go={go} active="test" />
      <main className="max-w-xl mx-auto px-4 py-6 sm:py-10">
        {!done ? (
          <div>
            <div className="flex items-center gap-3">
              <button onClick={() => go("home")} className="text-forest/70 hover:text-forest" aria-label={t("Keluar dari tes")}><Icon n="x" className="w-6 h-6" /></button>
              <div className="flex-1"><Bar value={((i + (picked !== null ? 1 : 0)) / N) * 100} /></div>
              <span className="font-display font-semibold text-forest w-14 text-right">{i + 1}/{N}</span>
            </div>
            <div className="mt-6 flex items-end gap-3">
              <Mascot3D className="w-20 h-20 shrink-0" />
              <div key={i} className="card relative px-5 py-4 pop flex-1 !rounded-bl-md"><p className="text-xs font-extrabold uppercase tracking-wider text-orange">{t("Soal")} {i + 1}</p><h2 className="font-display font-semibold text-2xl text-forest leading-snug">{q.q}</h2></div>
            </div>
            <div className="mt-5 grid gap-3">
              {q.o.map((o, k) => {
                const cls = picked === null ? "" : k === q.a ? "ok" : k === picked ? "bad" : "dim";
                return (
                  <button key={k} disabled={picked !== null} onClick={() => choose(k)} className={`opt ${cls}`}>
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-mint border-2 border-forest/15 grid place-items-center font-display font-bold text-forest text-sm">{"ABC"[k]}</span>
                    <span className="flex-1 text-lg">{o}</span>
                    {picked !== null && k === q.a && <Icon n="check" className="w-6 h-6 text-brand" sw={3.4} />}
                  </button>
                );
              })}
            </div>
            <div className="mt-6 min-h-[7.5rem]">
              {picked !== null && (
                <div className="rise">
                  <div className={`rounded-2xl p-4 font-bold ${picked === q.a ? "bg-[#DDF7E8] text-forest" : "bg-[#FFE8DC] text-[#8A3A07]"}`}>
                    <p className="font-display text-lg">{picked === q.a ? t("Betul! Kerja bagus.") : t("Belum tepat, tidak apa-apa.")}</p>
                    <p className="font-semibold">{q.why[L]}</p>
                  </div>
                  <Btn tone={picked === q.a ? "green" : "orange"} size="lg" className="w-full mt-4" onClick={next}>{i + 1 >= N ? t("Lihat Hasil") : t("Lanjut")}</Btn>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="relative card p-6 sm:p-8 text-center overflow-hidden pop">
            <Confetti />
            <Mascot3D className="w-40 h-40 mx-auto" />
            <p className="font-display font-semibold text-forest/70 mt-1">{t("Hasil Placement Test")}</p>
            <div className="flex justify-center mt-3"><Ring pct={(score / N) * 100} size={132} label={`${score}/${N}`} sub={t("benar")} tone={lv.tone} /></div>
            <p className="mt-5 text-sm font-extrabold uppercase tracking-wider text-forest/60">{t("Level yang cocok")}</p>
            <h2 className="font-display font-bold text-5xl" style={{ color: lv.tone }}>{lv.id}</h2>
            <p className="mt-3 font-semibold text-ink/80 max-w-sm mx-auto">{lv.focus[L]}</p>
            <div className="mt-4 inline-flex flex-wrap justify-center items-center gap-2 bg-mint rounded-2xl px-4 py-2 font-bold text-forest"><Icon n="book" className="w-5 h-5 shrink-0" />{t("Saran mulai")}: Level {lv.n} · {lv.id} ({lv.cefr}) · {t(STAGES[lv.stage][0], STAGES[lv.stage][1])}</div>
            <div className="mt-6 grid gap-3 text-left">
              <div className="rounded-2xl border-2 border-orange/30 bg-[#FFF3EA] p-4">
                <p className="font-display font-bold text-forest">{t("Belum daftar les?", "Haven't enrolled yet?")}</p>
                <p className="font-semibold text-ink/75 text-sm mt-0.5">{t("Lanjut ke WhatsApp admin untuk daftar dan pilih kelas yang cocok.", "Continue to the admin on WhatsApp to enrol and choose a class.")}</p>
                <a href={waLink(t(`Halo admin Englizilla, saya sudah mengerjakan Placement Test (hasil: Level ${lv.n} ${lv.id}, ${score}/${N}) dan ingin daftar les.`, `Hello Englizilla admin, I took the Placement Test (result: Level ${lv.n} ${lv.id}, ${score}/${N}) and would like to enrol.`))} target="_blank" rel="noopener noreferrer" className="btn btn-orange w-full mt-3"><Icon n="chat" className="w-5 h-5" />{t("Daftar les lewat WhatsApp", "Enrol via WhatsApp")}</a>
              </div>
              <div className="rounded-2xl border-2 border-forest/15 bg-white p-4">
                <p className="font-display font-bold text-forest">{t("Sudah jadi siswa Englizilla?", "Already an Englizilla student?")}</p>
                <Btn tone="green" className="w-full mt-3" onClick={() => go("login")}>{t("Masuk dan Mulai Belajar", "Sign in and start learning")}</Btn>
                <p className="mt-2 text-sm font-bold text-ink/65 text-center">{t("Siswa lama yang belum punya Nomor Induk?", "Current student without a Student ID?")}{" "}<button type="button" onClick={() => go("register")} className="font-display font-semibold text-forest underline underline-offset-4 decoration-orange decoration-2">{t("Registrasi ulang", "Re-register")}</button></p>
              </div>
              <Btn tone="white" onClick={retry}>{t("Ulangi Tes")}</Btn>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
