import { useState } from "react";
import { useL } from "../../i18n";
import { CUR } from "../../data/levels";
import { UNITS, LESSONS_PER_UNIT, uName, TOTAL_LESSONS, totalDone, statusOf, pointsOf } from "../../data/curriculum";
import { INITIAL } from "../../data/initialState";
import { Icon } from "../../components/ui/Icon";
import { Mascot3D, Brand } from "../../components/ui/Brand";
import { LangSwitch } from "../../components/ui/LangSwitch";
import { Btn } from "../../components/ui/Btn";
import { LearnTab } from "./LearnTab";
import { OlympiadTab } from "./OlympiadTab";
import { ParentSummary } from "./ParentSummary";

export function Dashboard({ s, setS, toast, logout, goHome, who, nis }) {
  const { t } = useL();
  const name = who || "Kayla";
  const parent = s.session === "parent";
  const tabs = parent ? [{ id: "summary", t: t("Ringkasan"), i: "chart" }, { id: "learn", t: t("Peta Belajar"), i: "book" }] : [{ id: "learn", t: t("Belajar"), i: "book" }, { id: "oly", t: t("Lomba"), i: "trophy" }];
  const [tab, setTab] = useState(tabs[0].id);
  const pts = pointsOf(s.lessons), done = totalDone(s.lessons), pct = Math.round((done / TOTAL_LESSONS) * 100);
  const ai = UNITS.findIndex((_, i) => statusOf(s.lessons, i) === "active");
  const streak = 3 + (s.todayDone ? 1 : 0);

  const onLesson = (i) => {
    const n = s.lessons[i], score = 70 + ((done * 13) % 31);
    const lessons = s.lessons.map((v, k) => (k === i ? v + 1 : v));
    const finished = n + 1 >= LESSONS_PER_UNIT;
    setS((p) => ({ ...p, lessons, todayDone: true, scores: [...p.scores, { u: i, l: n, s: score, d: ["Hari ini", "Today"] }].slice(-8) }));
    toast(t(`+25 XP. Skor ${score}`, `+25 XP. Score ${score}`), "g");
    if (finished) setTimeout(() => toast(i + 1 < UNITS.length ? t(`${UNITS[i].title} selesai! ${UNITS[i + 1].test ? "Tes level" : "Unit " + UNITS[i + 1].id} terbuka.`, `${UNITS[i].title} complete! ${UNITS[i + 1].test ? "The level test" : "Unit " + UNITS[i + 1].id} is unlocked.`) : t("Level Mover selesai! Siap naik ke Flyer."), "o"), 700);
    return finished;
  };
  const register = (v) => { setS((p) => ({ ...p, registered: v })); toast(v ? t("Pendaftaran berhasil. Semangat!") : t("Pendaftaran dibatalkan."), v ? "g" : "d"); };

  return (
    <div className="min-h-screen bg-cream pb-28 md:pb-12">
      <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b-2 border-forest/10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <Brand onClick={goHome} />
          <div className="flex items-center gap-1.5 sm:gap-2">
            {!parent && <>
              <span className="flex items-center gap-1 font-display font-bold text-orange px-1" title={t("Hari beruntun")}><Icon n="flame" className="w-5 h-5" />{streak}</span>
              <span className="flex items-center gap-1 font-display font-bold text-forest bg-white border-2 border-forest/10 rounded-full px-2.5 py-1 text-sm" title="XP"><Icon n="star" className="w-4 h-4 text-sun" />{pts}</span>
            </>}
            <LangSwitch />
            <Btn tone="white" size="sm" onClick={logout} aria-label={t("Keluar")}><Icon n="out" className="w-4 h-4" /><span className="hidden sm:inline">{t("Keluar")}</span></Btn>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <section className="relative rounded-[2rem] bg-brand text-white p-5 sm:p-7 overflow-hidden shadow-[0_6px_0_0_#0B6B3A] mb-6">
          <div className="absolute inset-0 dots opacity-30" />
          <div className="relative grid grid-cols-[1fr_auto] gap-3 items-center">
            <div>
              <p className="font-display font-semibold text-white/90">{parent ? t("Mode Orang Tua") : t(`Hai, ${name}!`, `Hi, ${name}!`)}<span className="text-white/80"> · Level {CUR.n} {CUR.id} ({CUR.cefr})</span>{nis && <span className="ml-2 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-sm font-extrabold tracking-wide" title={t("Nomor Induk Siswa", "Student ID")}>{nis}</span>}</p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight">{parent ? t(`Halo, ${who ? name : "Bunda Kayla"}`, `Hello, ${who ? name : "Kayla's Mom"}`) : ai >= 0 ? t(`Lanjut ${uName(UNITS[ai])}`, `Continue ${uName(UNITS[ai])}`) : t("Kamu hebat!")}</h1>
              <div className="mt-4 max-w-sm">
                <div className="flex justify-between text-sm font-extrabold mb-1"><span>{parent ? t(`Progres ${who ? "anak" : "Kayla"}`, `${who ? "Child's" : "Kayla's"} progress`) : t("Progres belajarmu")}</span><span>{pct}%</span></div>
                <div className="h-3.5 rounded-full bg-white/30 overflow-hidden"><div className="h-full rounded-full bg-white transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              </div>
            </div>
            <Mascot3D className="w-24 sm:w-36 h-auto float" />
          </div>
        </section>

        <div className="hidden md:flex gap-2 mb-6" role="tablist">
          {tabs.map((x) => <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className="tab"><Icon n={x.i} className="w-5 h-5" />{x.t}</button>)}
        </div>

        <div key={tab} className="rise">
          {tab === "learn" && <LearnTab s={s} readOnly={parent} onLesson={onLesson} toast={toast} />}
          {tab === "oly" && !parent && <OlympiadTab s={s} onRegister={register} />}
          {tab === "summary" && parent && <ParentSummary s={s} goTab={setTab} />}
        </div>
        <p className="mt-8 text-center text-sm font-bold text-forest/55">{t("Prototipe dengan data contoh. Progres tersimpan di browser ini.")}</p>
        <p className="text-center"><button onClick={() => { setS((p) => ({ ...INITIAL, view: "app", session: p.session, lang: p.lang })); toast(t("Data contoh direset."), "d"); }} className="text-sm font-bold text-forest/60 underline underline-offset-4">{t("Reset data contoh")}</button></p>
      </main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-forest/10 px-3 pt-2 pb-3 flex gap-2" role="tablist">
        {tabs.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className={`flex-1 flex flex-col items-center gap-0.5 rounded-2xl py-2 font-display font-semibold text-sm transition ${tab === x.id ? "bg-mint text-forest border-2 border-forest/15" : "text-forest/60 border-2 border-transparent"}`}>
            <Icon n={x.i} className="w-6 h-6" />{x.t}
          </button>
        ))}
      </nav>
    </div>
  );
}

