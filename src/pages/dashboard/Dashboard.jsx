import { useState, useEffect } from "react";
import { hasBackend } from "../../lib/supabase";
import { loadProgress, recordLesson, loadChildren } from "../../lib/progress";
import { useL } from "../../i18n";
import { CUR } from "../../data/levels";
import { UNITS, LESSONS_PER_UNIT, uName, TOTAL_LESSONS, totalDone, statusOf, pointsOf } from "../../data/curriculum";
import { INITIAL } from "../../data/initialState";
import { Icon } from "../../components/ui/Icon";
import { Mascot3D, Brand } from "../../components/ui/Brand";
import { LangSwitch } from "../../components/ui/LangSwitch";
import { Btn } from "../../components/ui/Btn";
import { LearnTab } from "./LearnTab";
import { MaterialsTab } from "./MaterialsTab";
import { OlympiadTab } from "./OlympiadTab";
import { ParentSummary } from "./ParentSummary";

export function Dashboard({ s: demoS, setS, toast, logout, goHome, who, nis, me }) {
  const { t } = useL();
  const parent = demoS.session === "parent";
  // Akun asli (Supabase): progres dari database. Mode demo: data contoh di browser.
  const real = hasBackend && !!me;
  const [children, setChildren] = useState(null);     // hanya orang tua
  const [kid, setKid] = useState(0);
  const [db, setDb] = useState(null);
  const [loadErr, setLoadErr] = useState(false);
  const target = real ? (parent ? children?.[kid] : me) : null;
  useEffect(() => {
    if (!real || !parent) return undefined;
    let alive = true;
    loadChildren(me.id).then((c) => alive && setChildren(c)).catch(() => alive && (setChildren([]), setLoadErr(true)));
    return () => { alive = false; };
  }, [real, parent, me?.id]);
  useEffect(() => {
    if (!target) return undefined;
    let alive = true; setDb(null);
    loadProgress(target.id).then((d) => alive && (setDb(d), setLoadErr(false))).catch(() => alive && setLoadErr(true));
    return () => { alive = false; };
  }, [target?.id]);
  const blank = { lessons: UNITS.map(() => 0), scores: [], todayDone: false, streak: 0, week: [0, 0, 0, 0, 0, 0, 0], todayIdx: (new Date().getDay() + 6) % 7 };
  const s = real ? { ...demoS, ...(db || blank), childName: target?.full_name, hasChild: !parent || !!target, loading: !db && !!target } : demoS;
  const name = parent && real ? (me.full_name || "").split(" ")[0] : who || "Kayla";
  const tabs = parent ? [{ id: "summary", t: t("Ringkasan"), i: "chart" }, { id: "learn", t: t("Peta Belajar"), i: "book" }] : [{ id: "learn", t: t("Belajar"), i: "book" }, ...(hasBackend && me ? [{ id: "mat", t: t("Materi", "Materials"), i: "doc" }] : []), { id: "oly", t: t("Lomba"), i: "trophy" }];
  const [tab, setTab] = useState(tabs[0].id);
  const pts = pointsOf(s.lessons), done = totalDone(s.lessons), pct = Math.round((done / TOTAL_LESSONS) * 100);
  const ai = UNITS.findIndex((_, i) => statusOf(s.lessons, i) === "active");
  const streak = s.streak ?? 3 + (s.todayDone ? 1 : 0);

  const onLesson = (i) => {
    const n = s.lessons[i], score = 70 + ((done * 13) % 31);
    const lessons = s.lessons.map((v, k) => (k === i ? v + 1 : v));
    const finished = n + 1 >= LESSONS_PER_UNIT;
    if (real) {
      const dt = new Date();
      setDb((p) => ({ ...(p || blank), lessons, todayDone: true, streak: (p?.todayDone ? p.streak : (p?.streak || 0) + 1),
        week: (p?.week || blank.week).map((v, k) => (k === blank.todayIdx ? 1 : v)),
        scores: [...(p?.scores || []), { u: i, l: n, s: score, d: [dt.toLocaleDateString("id-ID", { day: "numeric", month: "short" }), dt.toLocaleDateString("en-US", { month: "short", day: "numeric" })] }].slice(-8) }));
      recordLesson(i, n, score).catch(() => { toast(t("Progres belum tersimpan. Cek koneksi internet.", "Progress was not saved. Check your connection."), "d"); loadProgress(me.id).then(setDb).catch(() => {}); });
    } else {
      setS((p) => ({ ...p, lessons, todayDone: true, scores: [...p.scores, { u: i, l: n, s: score, d: ["Hari ini", "Today"] }].slice(-8) }));
    }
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
          {real && parent && children && !children.length && (
            <div className="card p-6 text-center mb-6"><p className="font-display font-bold text-forest text-xl">{t("Akun anak belum ditautkan", "No child linked yet")}</p><p className="font-semibold text-ink/75 mt-1">{t("Hubungi admin lewat WhatsApp dan sebutkan Nomor Induk anak (contoh EZ0001) supaya akunmu ditautkan.", "Contact the admin on WhatsApp with your child's Student ID (e.g. EZ0001) to link your account.")}</p></div>
          )}
          {real && parent && children?.length > 1 && (
            <div className="flex gap-2 mb-4 flex-wrap">{children.map((c, k) => <button key={c.id} onClick={() => setKid(k)} aria-pressed={kid === k} className={`rounded-full px-4 py-1.5 font-display font-semibold border-2 ${kid === k ? "bg-forest text-white border-forest" : "bg-white text-forest border-forest/20"}`}>{c.full_name}</button>)}</div>
          )}
          {loadErr && <p className="mb-4 font-bold text-[#B8470A]" role="alert">{t("Progres belum bisa dimuat. Coba muat ulang halaman.", "Could not load progress. Try reloading the page.")}</p>}
          {(!real || !parent || s.hasChild) && <>
          {tab === "learn" && <LearnTab s={s} readOnly={parent} onLesson={onLesson} toast={toast} />}
          {tab === "mat" && !parent && me && <MaterialsTab level={me.level_n || 1} />}
          {tab === "oly" && !parent && <OlympiadTab s={s} onRegister={register} />}
          {tab === "summary" && parent && <ParentSummary s={s} goTab={setTab} />}
          </>}
        </div>
        {!real && <p className="mt-8 text-center text-sm font-bold text-forest/55">{t("Prototipe dengan data contoh. Progres tersimpan di browser ini.")}</p>}
        {!real && <p className="text-center"><button onClick={() => { setS((p) => ({ ...INITIAL, view: "app", session: p.session, lang: p.lang })); toast(t("Data contoh direset."), "d"); }} className="text-sm font-bold text-forest/60 underline underline-offset-4">{t("Reset data contoh")}</button></p>}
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

