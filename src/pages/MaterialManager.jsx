import { useEffect, useState } from "react";
import { useL } from "../i18n";
import { Btn } from "../components/ui/Btn";
import { UploadButton } from "../components/ui/UploadButton";
import { CEFR_LEVELS } from "../data/levels";
import { listMaterials, saveMaterial, deleteMaterial, SKILL_NAMES } from "../lib/materialsApi";

const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink focus:border-brand";
const lab = "block font-display font-semibold text-forest text-sm";
const EMPTY = { level_n: 1, unit_n: null, skill: null, title: "", body: "", file_url: "", published: true };

export function MaterialManager({ toast }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const [rows, setRows] = useState(null);
  const [fLevel, setFLevel] = useState(0);
  const [form, setForm] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const load = async () => { try { setRows(await listMaterials()); } catch (e) { setRows([]); toast(t("Materi tidak bisa dimuat.", "Could not load materials."), "d"); } };
  useEffect(() => { load(); }, []);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const shown = (rows || []).filter((r) => !fLevel || r.level_n === fLevel);
  const levelName = (n) => `Level ${n} · ${CEFR_LEVELS[n - 1].id}`;

  const submit = async (e) => {
    e.preventDefault();
    const link = (form.file_url || "").trim();
    if (!form.title.trim()) return setErr(t("Isi judul materi.", "Enter a title."));
    if (link && !/^https:\/\//.test(link)) return setErr(t("Tautan harus diawali https://", "The link must start with https://"));
    setBusy(true); setErr("");
    try { await saveMaterial({ ...form, title: form.title.trim(), file_url: link || null }); toast(t("Materi disimpan.", "Material saved."), "g"); setForm(null); load(); }
    catch (x) { setErr(t("Gagal menyimpan materi.", "Could not save the material.")); }
    setBusy(false);
  };
  const remove = async (r) => {
    if (!window.confirm(t("Hapus materi ini? Tindakan ini tidak bisa dibatalkan.", "Delete this material? This cannot be undone."))) return;
    try { await deleteMaterial(r.id); toast(t("Materi dihapus.", "Material deleted."), "d"); load(); } catch (x) { toast(t("Gagal menghapus.", "Could not delete."), "d"); }
  };

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display font-bold text-forest text-xl">{t("Materi per level", "Materials by level")}</h2>
        {!form && <Btn tone="orange" size="sm" onClick={() => { setForm({ ...EMPTY, level_n: fLevel || 1 }); setErr(""); }}>{t("Tambah materi", "Add material")}</Btn>}
      </div>

      {form && (
        <form onSubmit={submit} className="mt-4 rounded-2xl border-2 border-forest/15 bg-mint/50 p-4 grid gap-3" noValidate>
          <div className="grid sm:grid-cols-3 gap-3">
            <label className={lab}>Level<select className={field} value={form.level_n} onChange={(e) => set("level_n", Number(e.target.value))}>{CEFR_LEVELS.map((l) => <option key={l.n} value={l.n}>{levelName(l.n)}</option>)}</select></label>
            <label className={lab}>Unit<select className={field} value={form.unit_n || ""} onChange={(e) => set("unit_n", Number(e.target.value) || null)}><option value="">{t("Umum", "General")}</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>Unit {n}</option>)}</select></label>
            <label className={lab}>Skill<select className={field} value={form.skill || ""} onChange={(e) => set("skill", e.target.value || null)}><option value="">-</option>{Object.keys(SKILL_NAMES).map((k) => <option key={k} value={k}>{SKILL_NAMES[k][L]}</option>)}</select></label>
          </div>
          <label className={lab}>{t("Judul", "Title")}<input className={field} value={form.title} onChange={(e) => set("title", e.target.value)} /></label>
          <label className={lab}>{t("Isi / penjelasan", "Text")}<textarea className={field} rows={6} value={form.body} onChange={(e) => set("body", e.target.value)} /></label>
          <label className={lab}>{t("Tautan file atau video (YouTube, Drive, dll.)", "File or video link (YouTube, Drive, etc.)")}<input className={field} type="url" placeholder="https://" value={form.file_url || ""} onChange={(e) => set("file_url", e.target.value)} /></label>
          <UploadButton accept="image/jpeg,image/png,image/webp,application/pdf,audio/*" folder="materials" label={t("Atau unggah file (PDF, gambar, audio; maks 10 MB)", "Or upload a file (PDF, image, audio; max 10 MB)")} onDone={(url) => set("file_url", url)} />
          <label className="flex items-center gap-2 font-bold text-ink/80"><input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="w-5 h-5 accent-[#00B159]" />{t("Tayangkan ke siswa", "Show to students")}</label>
          {err && <p className="text-sm font-extrabold text-[#B8470A]" role="alert">{err}</p>}
          <div className="flex gap-2"><Btn tone="green" size="sm" type="submit" disabled={busy}>{busy ? t("Menyimpan…", "Saving…") : t("Simpan", "Save")}</Btn><Btn tone="white" size="sm" type="button" onClick={() => setForm(null)}>{t("Batal", "Cancel")}</Btn></div>
        </form>
      )}

      <select aria-label="Level" className="mt-4 rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink" value={fLevel} onChange={(e) => setFLevel(Number(e.target.value))}>
        <option value={0}>{t("Semua level", "All levels")}</option>{CEFR_LEVELS.map((l) => <option key={l.n} value={l.n}>{levelName(l.n)}</option>)}</select>
      {!rows && <p className="mt-4 font-bold text-ink/60">{t("Memuat…", "Loading…")}</p>}
      {rows && (
        <ul className="mt-3 divide-y-2 divide-forest/10">
          {shown.map((r) => (
            <li key={r.id} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="min-w-0 flex-1 basis-56">
                <p className="font-bold text-ink">{r.title}</p>
                <p className="text-sm font-bold text-ink/60">{levelName(r.level_n)} · {r.unit_n ? `Unit ${r.unit_n}` : t("Umum", "General")}{r.skill ? ` · ${SKILL_NAMES[r.skill][L]}` : ""}{r.published ? "" : ` · ${t("Draf", "Draft")}`}</p>
              </div>
              <Btn tone="white" size="sm" onClick={() => { setForm({ ...r, file_url: r.file_url || "" }); setErr(""); }}>{t("Ubah", "Edit")}</Btn>
              <Btn tone="white" size="sm" onClick={() => remove(r)}>{t("Hapus", "Delete")}</Btn>
            </li>
          ))}
          {!shown.length && <li className="py-6 text-center font-bold text-ink/60">{t("Belum ada materi.", "No materials yet.")}</li>}
        </ul>
      )}
    </div>
  );
}
