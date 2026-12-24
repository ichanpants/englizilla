import { useEffect, useState } from "react";
import { useL } from "../../i18n";
import { CEFR_LEVELS } from "../../data/levels";
import { listMaterials, SKILL_NAMES } from "../../lib/materialsApi";

// Materi yang diisi admin/guru, sampai level siswa sendiri.
export function MaterialsTab({ level }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const [lv, setLv] = useState(level);
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    let alive = true; setRows(null); setErr(false);
    listMaterials(lv).then((r) => alive && setRows(r)).catch(() => alive && (setRows([]), setErr(true)));
    return () => { alive = false; };
  }, [lv]);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {CEFR_LEVELS.filter((l) => l.n <= level).map((l) => (
          <button key={l.n} onClick={() => setLv(l.n)} aria-pressed={lv === l.n} className={`rounded-full px-4 py-1.5 font-display font-semibold border-2 ${lv === l.n ? "bg-forest text-white border-forest" : "bg-white text-forest border-forest/20"}`}>Level {l.n} · {l.id}</button>
        ))}
      </div>
      {err && <p className="font-bold text-[#B8470A]" role="alert">{t("Materi belum bisa dimuat.", "Could not load materials.")}</p>}
      {!rows && <p className="font-bold text-ink/60">{t("Memuat…", "Loading…")}</p>}
      {rows && !err && !rows.length && <div className="card p-6 text-center font-bold text-ink/65">{t("Belum ada materi untuk level ini.", "No materials for this level yet.")}</div>}
      <div className="grid gap-4">
        {(rows || []).map((r) => (
          <article key={r.id} className="card p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-forest/60">{r.unit_n ? `Unit ${r.unit_n}` : t("Umum", "General")}{r.skill ? ` · ${SKILL_NAMES[r.skill][L]}` : ""}</p>
            <h3 className="font-display font-bold text-forest text-xl">{r.title}</h3>
            {r.body && <p className="mt-2 font-semibold text-ink/80 whitespace-pre-line">{r.body}</p>}
            {r.file_url && /^https:\/\//.test(r.file_url) && <a className="btn btn-green btn-sm mt-3" href={r.file_url} target="_blank" rel="noopener noreferrer">{t("Buka materi", "Open material")}</a>}
          </article>
        ))}
      </div>
    </div>
  );
}
