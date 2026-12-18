import { useMemo } from "react";
import { useL } from "../../i18n";
import { OTHERS } from "../../data/competition";

export function Leaderboard({ points }) {
  const { t } = useL();
  const rows = useMemo(() => [...OTHERS, { n: t("Kayla (kamu)"), p: points, me: true }].sort((a, b) => b.p - a.p), [points, t]);
  const medal = ["#FFC83D", "#C9D1CC", "#E08E54"];
  return (
    <ol className="grid gap-2">
      {rows.map((r, i) => (
        <li key={r.n + (r.me ? points : "")} className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 ${r.me ? "bg-[#DDF7E8] border-brand pop" : "bg-white border-forest/10"}`}>
          <span className="w-9 h-9 rounded-full grid place-items-center font-display font-bold shrink-0" style={i < 3 ? { background: medal[i], color: "#5A3A05" } : { background: "#EEF4F0", color: "#0B6B3A" }}>{i + 1}</span>
          <span className={`flex-1 font-display font-semibold truncate ${r.me ? "text-forest" : "text-ink"}`}>{r.n}</span>
          <span className="font-display font-bold text-forest">{r.p}<span className="text-xs font-bold text-forest/60 ml-1">XP</span></span>
        </li>
      ))}
    </ol>
  );
}
