import { useState } from "react";
import { waLink } from "../config";
import { useL } from "../i18n";
import { CEFR_LEVELS, STAGES } from "../data/levels";
import { Icon } from "./ui/Icon";
import { Btn } from "./ui/Btn";
import { Modal } from "./ui/Modal";

export function ClassModal({ c, onClose, go }) {
  const { t, lang } = useL(); const L = lang === "en" ? 1 : 0;
  const [name, setName] = useState(""), [pick, setPick] = useState("TOEFL"), [note, setNote] = useState("");
  const title = c.t[L];
  const noteLabel = c.k === "esp" ? t("Bidang atau keperluan") : c.k === "exam" ? t("Target skor atau jadwal tes (opsional)") : t("Jenjang atau kebutuhan");
  const msg = t(
    `Halo admin Englizilla, saya ingin mendaftar kelas ${title}.\nNama: ${name || "-"}${c.k === "exam" ? `\nUjian: ${pick}` : ""}\n${noteLabel}: ${note || "-"}`,
    `Hello Englizilla admin, I'd like to sign up for ${title}.\nName: ${name || "-"}${c.k === "exam" ? `\nExam: ${pick}` : ""}\n${noteLabel}: ${note || "-"}`
  );
  const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-4 py-3 font-bold text-ink focus:border-brand";
  return (
    <Modal title={title} onClose={onClose}>
      {c.k === "ge" ? (
        <div>
          <p className="font-semibold text-ink/80">{t("Kelas utama Englizilla. Materinya bisa diakses dari rumah, dari level Pre-Starter sampai Sky Learner.")}</p>
          <ul className="mt-4 grid gap-2">
            {STAGES.map((st, si) => (
              <li key={si} className="rounded-xl bg-mint px-3 py-2"><p className="font-display font-semibold text-forest">{t(st[0], st[1])}</p><p className="text-sm font-bold text-ink/70">{CEFR_LEVELS.filter((l) => l.stage === si).map((l) => `${l.id} (${l.cefr})`).join(", ")}</p></li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3">
            <Btn tone="orange" size="lg" onClick={() => { onClose(); go("test"); }}>{t("Cari Levelku (Placement Test)")}<Icon n="arrow" className="w-5 h-5" /></Btn>
            <Btn tone="white" onClick={() => { onClose(); go("login"); }}>{t("Masuk (Siswa / Orang Tua)")}</Btn>
          </div>
        </div>
      ) : (
        <div>
          <p className="font-semibold text-ink/80">{c.d[L]}</p>
          {(c.k === "exam" || c.k === "esp") && <p className="mt-2 text-sm font-bold text-forest/70 bg-mint rounded-xl px-3 py-2">{t("Materi belajar dari rumah di platform hanya untuk General English. Kelas ini didaftarkan lewat admin.")}</p>}
          <label htmlFor="f-name" className="block mt-4 font-display font-semibold text-forest">{t("Nama")}</label>
          <input id="f-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
          {c.k === "exam" && <>
            <label htmlFor="f-pick" className="block mt-3 font-display font-semibold text-forest">{t("Ujian")}</label>
            <select id="f-pick" value={pick} onChange={(e) => setPick(e.target.value)} className={field}><option>TOEFL</option><option>IELTS</option></select>
          </>}
          <label htmlFor="f-note" className="block mt-3 font-display font-semibold text-forest">{noteLabel}</label>
          <input id="f-note" value={note} onChange={(e) => setNote(e.target.value)} className={field} />
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-green btn-lg w-full mt-5"><Icon n="chat" className="w-5 h-5" />{t("Kirim ke WhatsApp Admin")}</a>
          <p className="mt-2 text-center text-xs font-bold text-forest/60">{t("Pesan akan terisi otomatis di WhatsApp. Kamu tinggal menekan kirim.")}</p>
        </div>
      )}
    </Modal>
  );
}
