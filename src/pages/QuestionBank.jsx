import { useEffect, useState } from "react";
import { useL } from "../i18n";
import { Btn } from "../components/ui/Btn";
import { KINDS, listQuestions, saveQuestion, setPublished, deleteQuestion } from "../lib/questionsApi";

const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink focus:border-brand";
const EMPTY = { kind: "placement", level_n: 1, unit_n: 1, prompt: "", options: ["", "", ""], answer_index: 0, explanation_id: "", explanation_en: "", published: true };

export function QuestionBank({ toast }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState(false);
  const [fKind, setFKind] = useState("all");
  const [fLevel, setFLevel] = useState(0);
  const [form, setForm] = useState(null);       // null = tertutup, objek = sedang tambah/ubah
  const [formErr, setFormErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => { try { setRows(await listQuestions()); setErr(false); } catch (e) { setErr(true); } };
  useEffect(() => { load(); }, []);

  const shown = (rows || []).filter((r) => (fKind === "all" || r.kind === fKind) && (!fLevel || r.level_n === fLevel));
  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const updOpt = (i, v) => setForm((f) => ({ ...f, options: f.options.map((o, k) => (k === i ? v : o)) }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.prompt.trim() || form.options.some((o) => !o.trim())) return setFormErr(t("Isi soal dan ketiga pilihan jawaban.", "Fill in the question and all three options."));
    setBusy(true); setFormErr("");
    try { await saveQuestion(form); toast(form.id ? t("Soal diperbarui.", "Question updated.") : t("Soal ditambahkan.", "Question added."), "g"); setForm(null); load(); }
    catch (x) { setFormErr(t("Gagal menyimpan soal.", "Could not save the question.")); }
    setBusy(false);
  };
  const toggle = async (r) => { try { await setPublished(r.id, !r.published); load(); } catch (x) { toast(t("Gagal mengubah status.", "Could not change status."), "d"); } };
  const remove = async (r) => {
    if (!window.confirm(t("Hapus soal ini? Tindakan ini tidak bisa dibatalkan.", "Delete this question? This cannot be undone."))) return;
    try { await deleteQuestion(r.id); toast(t("Soal dihapus.", "Question deleted."), "d"); load(); } catch (x) { toast(t("Gagal menghapus.", "Could not delete."), "d"); }
  };

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display font-bold text-forest text-xl">{t("Bank Soal", "Question Bank")}{rows && <span className="text-ink/50 font-bold text-base"> · {shown.length}/{rows.length}</span>}</h2>
        {!form && <Btn tone="orange" size="sm" onClick={() => { setForm({ ...EMPTY }); setFormErr(""); }}>{t("Tambah soal", "Add question")}</Btn>}
      </div>

      {form && (
        <form onSubmit={submit} className="mt-4 rounded-2xl border-2 border-forest/15 bg-mint/50 p-4 grid gap-3" noValidate>
          <h3 className="font-display font-bold text-forest">{form.id ? t("Ubah soal", "Edit question") : t("Soal baru", "New question")}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <label className="font-display font-semibold text-forest text-sm">{t("Jenis", "Type")}
              <select className={field} value={form.kind} onChange={(e) => upd("kind", e.target.value)}>{Object.keys(KINDS).map((k) => <option key={k} value={k}>{KINDS[k][L]}</option>)}</select></label>
            <label className="font-display font-semibold text-forest text-sm">Level
              <select className={field} value={form.level_n} onChange={(e) => upd("level_n", Number(e.target.value))}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>Level {n}</option>)}</select></label>
            {form.kind === "unit" && <label className="font-display font-semibold text-forest text-sm">Unit
              <select className={field} value={form.unit_n} onChange={(e) => upd("unit_n", Number(e.target.value))}>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>Unit {n}</option>)}</select></label>}
          </div>
          <label className="font-display font-semibold text-forest text-sm">{t("Soal", "Question")}
            <textarea className={field} rows={2} value={form.prompt} onChange={(e) => upd("prompt", e.target.value)} /></label>
          <fieldset>
            <legend className="font-display font-semibold text-forest text-sm">{t("Pilihan jawaban (pilih yang benar)", "Answer options (select the correct one)")}</legend>
            {form.options.map((o, i) => (
              <div key={i} className="mt-2 flex items-center gap-2">
                <input type="radio" name="correct" checked={form.answer_index === i} onChange={() => upd("answer_index", i)} aria-label={`${t("Jawaban benar", "Correct answer")} ${"ABC"[i]}`} className="w-5 h-5 accent-[#00B159] shrink-0" />
                <span className="w-6 font-display font-bold text-forest">{"ABC"[i]}</span>
                <input className={`${field} !mt-0`} value={o} onChange={(e) => updOpt(i, e.target.value)} />
              </div>
            ))}
          </fieldset>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="font-display font-semibold text-forest text-sm">{t("Penjelasan (Indonesia)", "Explanation (Indonesian)")}<textarea className={field} rows={2} value={form.explanation_id} onChange={(e) => upd("explanation_id", e.target.value)} /></label>
            <label className="font-display font-semibold text-forest text-sm">{t("Penjelasan (Inggris)", "Explanation (English)")}<textarea className={field} rows={2} value={form.explanation_en} onChange={(e) => upd("explanation_en", e.target.value)} /></label>
          </div>
          <label className="flex items-center gap-2 font-bold text-ink/80"><input type="checkbox" checked={form.published} onChange={(e) => upd("published", e.target.checked)} className="w-5 h-5 accent-[#00B159]" />{t("Tayang (bisa dikerjakan murid)", "Published (students can take it)")}</label>
          {formErr && <p className="text-sm font-extrabold text-[#B8470A]" role="alert">{formErr}</p>}
          <div className="flex gap-2"><Btn tone="green" size="sm" type="submit" disabled={busy}>{busy ? t("Menyimpan…", "Saving…") : t("Simpan", "Save")}</Btn><Btn tone="white" size="sm" type="button" onClick={() => setForm(null)}>{t("Batal", "Cancel")}</Btn></div>
        </form>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        <select aria-label={t("Jenis", "Type")} className="rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink" value={fKind} onChange={(e) => setFKind(e.target.value)}>
          <option value="all">{t("Semua jenis", "All types")}</option>{Object.keys(KINDS).map((k) => <option key={k} value={k}>{KINDS[k][L]}</option>)}</select>
        <select aria-label="Level" className="rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink" value={fLevel} onChange={(e) => setFLevel(Number(e.target.value))}>
          <option value={0}>{t("Semua level", "All levels")}</option>{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>Level {n}</option>)}</select>
      </div>

      {err && <p className="mt-4 font-extrabold text-[#B8470A]" role="alert">{t("Bank soal tidak bisa dimuat.", "Could not load the question bank.")}</p>}
      {!rows && !err && <p className="mt-4 font-bold text-ink/60">{t("Memuat…", "Loading…")}</p>}
      {rows && (
        <ul className="mt-3 divide-y-2 divide-forest/10">
          {shown.map((r) => (
            <li key={r.id} className="py-3 flex flex-wrap items-start gap-x-4 gap-y-2">
              <div className="min-w-0 flex-1 basis-64">
                <p className="font-bold text-ink">{r.prompt}</p>
                <p className="mt-1 text-sm font-semibold text-ink/60">{r.options.map((o, i) => <span key={i} className={i === r.answer_index ? "text-forest font-extrabold" : ""}>{"ABC"[i]}. {o}{i < r.options.length - 1 ? "  ·  " : ""}</span>)}</p>
                <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-extrabold">
                  <span className="rounded-full bg-mint border border-forest/10 px-2 py-0.5 text-forest">Level {r.level_n}</span>
                  <span className="rounded-full bg-mint border border-forest/10 px-2 py-0.5 text-forest">{KINDS[r.kind][L]}{r.kind === "unit" && r.unit_n ? ` ${r.unit_n}` : ""}</span>
                  {!r.published && <span className="rounded-full bg-[#FFE8DC] px-2 py-0.5 text-[#8A3A07]">{t("Draf", "Draft")}</span>}
                </p>
              </div>
              <div className="flex gap-2">
                <Btn tone="white" size="sm" onClick={() => toggle(r)}>{r.published ? t("Sembunyikan", "Unpublish") : t("Tayangkan", "Publish")}</Btn>
                <Btn tone="white" size="sm" onClick={() => { setForm({ ...r, options: [...r.options], explanation_id: r.explanation_id || "", explanation_en: r.explanation_en || "", unit_n: r.unit_n || 1 }); setFormErr(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{t("Ubah", "Edit")}</Btn>
                <Btn tone="white" size="sm" onClick={() => remove(r)}>{t("Hapus", "Delete")}</Btn>
              </div>
            </li>
          ))}
          {!shown.length && <li className="py-6 text-center font-bold text-ink/60">{t("Belum ada soal untuk filter ini.", "No questions for this filter.")}</li>}
        </ul>
      )}
    </div>
  );
}
