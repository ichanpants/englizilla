import { useL } from "../../i18n";
import { CUR } from "../../data/levels";
import { UNITS, LESSONS_PER_UNIT, LESSON_NAMES, uName, TOTAL_LESSONS, totalDone, statusOf } from "../../data/curriculum";
import { COMP, MY_COMP } from "../../data/competition";
import { Icon } from "../../components/ui/Icon";
import { Btn } from "../../components/ui/Btn";
import { Bar } from "../../components/ui/Bar";
import { Ring } from "../../components/ui/Ring";

export function ParentSummary({ s, goTab }) {
  const { t, lang } = useL(); const L = lang === "en" ? 1 : 0;
  const done = totalDone(s.lessons), pct = Math.round((done / TOTAL_LESSONS) * 100);
  const unitsDone = s.lessons.filter((n) => n >= LESSONS_PER_UNIT).length;
  const ai = UNITS.findIndex((_, i) => statusOf(s.lessons, i) === "active");
  const au = UNITS[ai] || UNITS[UNITS.length - 1];
  const days = lang === "en" ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "S", "R", "K", "J", "S", "M"], week = s.week || [1, 1, 1, s.todayDone ? 1 : 0, 0, 0, 0];
  const todayIdx = s.todayIdx ?? 3, kid = s.childName ? s.childName.split(" ")[0] : "Kayla";
  const streak = s.streak ?? 3 + (s.todayDone ? 1 : 0);
  const recent = s.scores.slice(-3).reverse();
  const avg = s.scores.length ? Math.round(s.scores.reduce((a, b) => a + b.s, 0) / s.scores.length) : 0;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section className="card p-5 flex items-center gap-5 md:col-span-2">
        <Ring pct={pct} size={116} label={`${pct}%`} sub={t("selesai")} />
        <div className="flex-1">
          <h3 className="font-display font-bold text-2xl text-forest">{t(`Progres belajar ${kid}`, `${kid}'s learning progress`)}</h3>
          <p className="font-semibold text-ink/75 mt-1">{t(`${unitsDone} dari ${UNITS.length} unit selesai, ${done} dari ${TOTAL_LESSONS} pelajaran.`, `${unitsDone} of ${UNITS.length} units complete, ${done} of ${TOTAL_LESSONS} lessons.`)}</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#FFE8DC] text-[#8A3A07] font-bold text-sm px-3 py-1">{t("Sedang di")} {CUR.id} · {uName(au)}</p>
        </div>
      </section>

      <section className="card p-5">
        <div className="flex items-baseline justify-between"><h3 className="font-display font-bold text-xl text-forest">{t("Skor terbaru")}</h3><span className="text-sm font-bold text-forest/60">{t("Rata-rata")} {avg}</span></div>
        {!recent.length && <p className="mt-3 font-semibold text-ink/60">{t("Belum ada pelajaran yang diselesaikan.", "No lessons completed yet.")}</p>}
        <ul className="mt-3 grid gap-3">
          {recent.map((r, i) => (
            <li key={`${r.u}-${r.l}-${i}-${r.s}`} className="pop">
              <div className="flex justify-between gap-3 font-bold text-sm"><span className="truncate">{UNITS[r.u].title}: {LESSON_NAMES[r.l][L]}</span><span className="text-forest font-display text-base">{r.s}</span></div>
              <Bar value={r.s} tone={r.s < 80 ? "o" : undefined} /><span className="text-xs font-bold text-forest/55">{typeof r.d === "string" ? r.d : r.d[L]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-5">
        <h3 className="font-display font-bold text-xl text-forest flex items-center gap-2"><Icon n="flame" className="w-6 h-6 text-orange" />{t("Rutin minggu ini")}</h3>
        <p className="font-semibold text-ink/75 mt-1">{t(`${streak} hari beruntun. ${s.todayDone ? "Hari ini sudah belajar." : "Hari ini belum belajar."}`, `${streak}-day streak. ${s.todayDone ? "Studied today." : "Hasn't studied today yet."}`)}</p>
        <div className="mt-4 flex justify-between gap-1">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className={`w-9 h-9 rounded-full grid place-items-center ${week[i] ? "bg-brand text-white pop" : i === todayIdx ? "border-2 border-dashed border-orange bg-white" : "bg-[#E9EFEB]"}`}>{week[i] ? <Icon n="check" className="w-4 h-4" sw={3.5} /> : null}</span>
              <span className="text-xs font-extrabold text-forest/60">{d}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-5">
        <h3 className="font-display font-bold text-xl text-forest">{t("Olimpiade")}</h3>
        <p className="mt-1 font-semibold text-ink/80">{t("Spelling Cup, 31 Januari 2027")} · {t(COMP[MY_COMP - 1].g[0], COMP[MY_COMP - 1].g[1])}</p>
        <p className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-extrabold ${s.registered ? "bg-[#DDF7E8] text-forest" : "bg-[#E9EFEB] text-forest/70"}`}>{s.registered && <Icon n="check" className="w-4 h-4" sw={3.5} />}{s.registered ? t("Kayla sudah terdaftar") : t("Belum terdaftar")}</p>
      </section>

      <section className="card p-5 !bg-mint">
        <h3 className="font-display font-bold text-xl text-forest">{t("Saran untuk di rumah")}</h3>
        <p className="mt-1 font-semibold text-ink/85">{t(`Ajak ${kid} mengulang materi ${au.title} sebelum tidur. Sepuluh menit sudah cukup.`, `Ask ${kid} to review the ${au.title} material before bed. Ten minutes is enough.`)}</p>
        <Btn tone="green" size="sm" className="mt-3" onClick={() => goTab("learn")}>{t("Lihat peta unit")}<Icon n="arrow" className="w-4 h-4" /></Btn>
      </section>
    </div>
  );
}
