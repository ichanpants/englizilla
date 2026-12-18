import { useState } from "react";
import { useL } from "../../i18n";
import { CEFR_LEVELS, STAGES, CUR } from "../../data/levels";
import { UNITS, LESSONS_PER_UNIT, LESSON_NAMES, statusOf } from "../../data/curriculum";
import { Icon } from "../../components/ui/Icon";
import { Mascot3D } from "../../components/ui/Brand";
import { Btn } from "../../components/ui/Btn";
import { Bar } from "../../components/ui/Bar";
import { Confetti } from "../../components/ui/Confetti";

export function LearnTab({ s, readOnly, onLesson, toast }) {
  const { t, lang } = useL(); const L = lang === "en" ? 1 : 0;
  const [busy, setBusy] = useState(null);
  const [burst, setBurst] = useState(0);
  const activeIdx = UNITS.findIndex((_, i) => statusOf(s.lessons, i) === "active");
  const startLesson = (i) => {
    if (busy !== null) return;
    setBusy(i);
    setTimeout(() => { const finished = onLesson(i); setBusy(null); if (finished) setBurst((b) => b + 1); }, 1100);
  };
  return (
    <div className="relative">
      <div className="card p-4 mb-6">
        <div className="flex items-baseline justify-between gap-2 flex-wrap"><p className="font-display font-semibold text-forest">{t("Jalur level")} <span className="text-forest/60 font-bold text-sm">· General English</span></p><p className="text-sm font-bold text-forest/60">Level {CUR.n} · {CUR.id} ({CUR.cefr}) · {t(STAGES[CUR.stage][0], STAGES[CUR.stage][1])}</p></div>
        <ol className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label={t("Tujuh level Englizilla")}>
          {CEFR_LEVELS.map((lv) => {
            const st = lv.n < CUR.n ? "done" : lv.n === CUR.n ? "now" : "next";
            return (
              <li key={lv.n} aria-current={st === "now" ? "step" : undefined} className={`shrink-0 min-w-[5.6rem] rounded-2xl border-2 px-3 py-2 text-center ${st === "now" ? "bg-orange text-white border-[#B8470A] shadow-[0_3px_0_0_#B8470A]" : st === "done" ? "bg-[#DDF7E8] border-brand/40 text-forest" : "bg-white border-forest/10 text-forest/50"}`}>
                <span className="block text-[11px] font-extrabold uppercase tracking-wider opacity-80">{st === "done" ? <Icon n="check" className="w-3.5 h-3.5 inline" sw={3.5} /> : `Level ${lv.n}`}</span>
                <span className="block font-display font-semibold leading-tight">{lv.id}</span>
                <span className="block text-xs font-bold opacity-80">{lv.cefr}</span>
              </li>
            );
          })}
        </ol>
      </div>
      {burst > 0 && <div key={burst} className="absolute inset-x-0 -top-4 h-72 z-10"><Confetti n={40} /></div>}
      <ol className="relative">
        {UNITS.map((u, i) => {
          const st = statusOf(s.lessons, i), n = s.lessons[i], pct = (n / LESSONS_PER_UNIT) * 100, last = i === UNITS.length - 1;
          const node = st === "done" ? "bg-brand text-white shadow-[0_4px_0_0_#0B6B3A]" : st === "active" ? "bg-orange text-white shadow-[0_4px_0_0_#B8470A] pulse-o" : "bg-[#DDE8E0] text-forest/50 shadow-[0_4px_0_0_#C3D3C8]";
          return (
            <li key={u.id} className="flex gap-3 sm:gap-5 rise" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full grid place-items-center font-display font-bold text-xl shrink-0 ${node}`}>
                  {st === "done" ? <Icon n="check" className="w-6 h-6" sw={3.5} /> : st === "locked" ? <Icon n="lock" className="w-5 h-5" /> : u.test ? <Icon n="trophy" className="w-6 h-6" /> : u.id}
                </div>
                {!last && <div className="w-1.5 flex-1 min-h-6 rounded-full my-1" style={st === "done" ? { background: "#00B159" } : { backgroundImage: "repeating-linear-gradient(#DDE8E0 0 8px,transparent 8px 14px)" }} />}
              </div>
              <div className="flex-1 min-w-0 pb-5">
                <div
                  onClick={() => st === "locked" && toast(t(`Selesaikan Unit ${u.id - 1} dulu, ya.`, `Finish Unit ${u.id - 1} first.`), "o")}
                  className={`card p-4 sm:p-5 ${st === "active" ? "!border-orange !shadow-[0_6px_0_0_#F9B27A]" : ""} ${st === "locked" ? "!bg-white/60 cursor-not-allowed" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-forest/60">{u.test ? t("Tes akhir level") : `Unit ${u.id}`}</p>
                      <h3 className={`font-display font-semibold text-xl sm:text-2xl ${st === "locked" ? "text-forest/50" : "text-forest"}`}>{u.title}</h3>
                      <p className={`font-semibold text-sm ${st === "locked" ? "text-ink/40" : "text-ink/70"}`}>{u.sub[L]}</p>
                    </div>
                    <span className={`shrink-0 text-xs font-extrabold px-3 py-1 rounded-full ${st === "done" ? "bg-[#DDF7E8] text-forest" : st === "active" ? "bg-[#FFE8DC] text-[#B8470A]" : "bg-[#E9EFEB] text-forest/60"}`}>{st === "done" ? t("Selesai") : st === "active" ? t("Aktif") : t("Terkunci")}</span>
                  </div>
                  {st !== "locked" && (
                    <div className="mt-3 flex items-center gap-3"><div className="flex-1"><Bar value={pct} tone={st === "active" ? "o" : undefined} /></div><span className="font-display font-semibold text-forest text-sm w-10 text-right">{Math.round(pct)}%</span></div>
                  )}
                  {st === "active" && (
                    <div className="mt-4">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {LESSON_NAMES.map((ln, k) => (
                          <span key={k} className={`text-xs font-bold px-2.5 py-1 rounded-full border-2 flex items-center gap-1 ${k < n ? "bg-[#DDF7E8] border-brand/40 text-forest" : k === n ? "bg-white border-orange text-[#B8470A]" : "bg-white border-forest/10 text-forest/50"}`}>{k < n && <Icon n="check" className="w-3 h-3" sw={3.5} />}{ln[L]}</span>
                        ))}
                      </div>
                      {readOnly ? (
                        <p className="flex items-center gap-2 font-bold text-forest bg-mint rounded-xl px-3 py-2"><Icon n="eye" className="w-5 h-5 shrink-0" />{t("Kayla sedang mengerjakan")}: {LESSON_NAMES[n][L]}</p>
                      ) : (
                        <Btn tone="orange" size="lg" className="w-full relative overflow-hidden" disabled={busy !== null} onClick={() => startLesson(i)}>
                          {busy === i ? (<><span className="absolute inset-y-0 left-0 bg-white/25" style={{ animation: "fillbar 1.1s linear forwards" }} />{t("Mengerjakan…")}</>) : (<><Icon n="play" className="w-5 h-5" />{n === 0 ? t("Mulai") : t("Lanjut", "Continue")}: {LESSON_NAMES[n][L]}</>)}
                        </Btn>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {activeIdx === -1 && <div className="card p-6 text-center pop"><Mascot3D className="w-28 h-28 mx-auto" /><h3 className="font-display font-bold text-2xl text-forest">{t("Level Mover selesai!")}</h3><p className="font-semibold text-ink/70">{t("Hebat sekali. Siap naik ke level Flyer.")}</p></div>}
    </div>
  );
}
