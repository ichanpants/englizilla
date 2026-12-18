import { useState } from "react";
import { useL } from "../../i18n";
import { pointsOf } from "../../data/curriculum";
import { COMP, MY_COMP, OLY_TARGET } from "../../data/competition";
import { Icon } from "../../components/ui/Icon";
import { Mascot3D } from "../../components/ui/Brand";
import { Btn } from "../../components/ui/Btn";
import { Modal } from "../../components/ui/Modal";
import { useCountdown } from "./useCountdown";
import { Leaderboard } from "./Leaderboard";

export function OlympiadTab({ s, onRegister }) {
  const { t } = useL();
  const cd = useCountdown(OLY_TARGET);
  const [open, setOpen] = useState(false), [ok, setOk] = useState(false);
  const pts = pointsOf(s.lessons);
  const Box = ({ v, l }) => <div className="bg-white/15 rounded-2xl px-2 py-2 text-center min-w-[3.6rem] sm:min-w-[4.5rem]"><div className="font-display font-bold text-3xl sm:text-4xl tabular-nums">{String(v).padStart(2, "0")}</div><div className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">{l}</div></div>;
  return (
    <div className="grid gap-6">
      <section className="relative rounded-[2rem] bg-forest text-white p-5 sm:p-7 overflow-hidden shadow-[0_6px_0_0_#064a27]">
        <div className="absolute inset-0 dots opacity-30" />
        <div className="relative grid sm:grid-cols-[1fr_auto] gap-4 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-orange text-white rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider"><span className="w-2 h-2 rounded-full bg-white animate-pulse" />{t("Pendaftaran dibuka")}</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight">Englizilla Junior Spelling Cup</h2>
            <p className="font-semibold text-white/85 mt-2 max-w-md">{t("Lomba mengeja dan kosakata untuk siswa Englizilla. Ada 3 babak, babak pertama dikerjakan online dari rumah.")}</p>
            <div className="mt-5 flex gap-2 sm:gap-3" role="timer" aria-label={t("Hitung mundur lomba")}><Box v={cd.d} l={t("Hari")} /><Box v={cd.h} l={t("Jam")} /><Box v={cd.m} l={t("Menit")} /><Box v={cd.s} l={t("Detik")} /></div>
            <p className="mt-3 text-sm font-bold text-white/75 flex items-center gap-1.5"><Icon n="clock" className="w-4 h-4 shrink-0" />{t("Babak 1: 31 Januari 2027, 09.00 WIB")}</p>
            <p className="mt-2 inline-flex items-center gap-2 bg-white/15 rounded-full px-3 py-1 text-sm font-extrabold">{t("Kategori kamu")}: Competition Level {MY_COMP} · {t(COMP[MY_COMP - 1].g[0], COMP[MY_COMP - 1].g[1])}</p>
          </div>
          <Mascot3D className="hidden sm:block w-36 h-auto float" />
        </div>
        <div className="relative mt-5">
          {s.registered ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-white text-forest font-display font-semibold rounded-2xl px-4 py-3 pop"><Icon n="check" className="w-5 h-5 text-brand" sw={3.5} />{t("Kamu sudah terdaftar")}</span>
              <button className="font-bold underline underline-offset-4 text-white/85 hover:text-white" onClick={() => onRegister(false)}>{t("Batalkan")}</button>
            </div>
          ) : <Btn tone="orange" size="lg" onClick={() => { setOk(false); setOpen(true); }}><Icon n="trophy" className="w-5 h-5" />{t("Daftar Sekarang")}</Btn>}
        </div>
      </section>

      <section>
        <h3 className="font-display font-bold text-2xl text-forest">{t("Materi latihan lomba per kelas")}</h3>
        <p className="font-semibold text-ink/70 mt-1">{t("Dari spelling bee pertama di Kelas 1 sampai naskah simulasi lengkap di Kelas 12.")}</p>
        <ol className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMP.map((c) => (
            <li key={c.n} className={`card p-4 ${c.n === MY_COMP ? "!border-orange !shadow-[0_5px_0_0_#F9B27A]" : ""}`}>
              <div className="flex items-center justify-between gap-2"><span className="text-xs font-extrabold uppercase tracking-wider text-forest/60">{t(c.st[0], c.st[1])} · {t(c.g[0], c.g[1])}</span>{c.n === MY_COMP && <span className="text-[11px] font-extrabold bg-[#FFE8DC] text-[#B8470A] rounded-full px-2 py-0.5">{t("Kategorimu")}</span>}</div>
              <h4 className="mt-1 font-display font-semibold text-xl text-forest">Competition Level {c.n}</h4>
              <p className="mt-1 text-sm font-semibold text-ink/75">{t(c.f[0], c.f[1])}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid md:grid-cols-[1.2fr_.8fr] gap-6 items-start">
        <section>
          <div className="flex items-end justify-between mb-3 gap-2"><h3 className="font-display font-bold text-2xl text-forest">{t("Papan Peringkat")}</h3><span className="text-sm font-bold text-forest/60">{t("Poin XP minggu ini")}</span></div>
          <Leaderboard points={pts} />
          <p className="mt-3 text-sm font-bold text-forest/70">{t("Selesaikan pelajaran di tab Belajar untuk naik peringkat. Tiap pelajaran bernilai 25 XP.")}</p>
        </section>
        <section className="card p-5">
          <h3 className="font-display font-bold text-xl text-forest">{t("Lomba berikutnya")}</h3>
          <div className="mt-3 rounded-2xl bg-mint p-4">
            <p className="font-display font-semibold text-forest text-lg">Storytelling Challenge</p>
            <p className="font-semibold text-ink/70 text-sm mt-0.5">{t("Bercerita pendek dalam bahasa Inggris.")}</p>
            <span className="inline-block mt-2 text-xs font-extrabold bg-white rounded-full px-3 py-1 text-forest/70 border-2 border-forest/10">{t("Segera hadir")}</span>
          </div>
        </section>
      </div>

      {open && (
        <Modal title={t("Daftar Spelling Cup")} onClose={() => setOpen(false)}>
          <p className="font-semibold text-ink/80">{t(`Kamu akan terdaftar di Babak 1 pada 31 Januari 2027, kategori Competition Level ${MY_COMP} (${COMP[MY_COMP - 1].g[0]}). Orang tua akan melihat statusnya di ringkasan mereka.`, `You'll be registered for Round 1 on January 31, 2027, in Competition Level ${MY_COMP} (${COMP[MY_COMP - 1].g[1]}). Your parent will see the status in their summary.`)}</p>
          <label className="mt-4 flex items-start gap-3 font-bold text-forest cursor-pointer"><input id="oly-ok" type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 w-5 h-5 accent-[#00B159]" />{t("Saya sudah izin orang tua")}</label>
          <Btn tone="orange" size="lg" className="w-full mt-5" disabled={!ok} onClick={() => { onRegister(true); setOpen(false); }}>{t("Konfirmasi Pendaftaran")}</Btn>
        </Modal>
      )}
    </div>
  );
}
