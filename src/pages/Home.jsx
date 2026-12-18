import { useState } from "react";
import { ASSETS } from "../assets";
import { waLink } from "../config";
import { useL } from "../i18n";
import { CEFR_LEVELS, STAGES } from "../data/levels";
import { ENG_CLASSES, OTHER_CLASSES } from "../data/classes";
import { SKILLS } from "../data/curriculum";
import { Icon } from "../components/ui/Icon";
import { Mascot3D } from "../components/ui/Brand";
import { Btn } from "../components/ui/Btn";
import { Modal } from "../components/ui/Modal";
import { WaFloat } from "../components/WaFloat";
import { ClassModal } from "../components/ClassModal";
import { PublicNav } from "../components/PublicNav";
import { Gallery } from "../components/Gallery";

export function Home({ go, demoParent }) {
  const { t, lang } = useL();
  const [sel, setSel] = useState(null);
  const [cls, setCls] = useState(null);
  const programs = [
    { i: "book", t: t("Kursus Belajar dari Rumah"), d: t("Belajar bahasa Inggris dari rumah lewat 7 level, dengan latihan 5 skill, tes unit, dan tes level."), c: "#00B159",
      who: t("Untuk siswa yang ingin belajar mandiri dari rumah, mulai dari Pre-Starter sampai Sky Learner."),
      list: [t("Latihan Reading, Listening, Speaking, Writing, dan Grammar"), t("Tiap level: 4 tes unit dan 1 tes akhir level"), t("Level mengacu pada Cambridge Young Learners dan CEFR")],
      units: "Pre-Starter, Starter, Mover, Flyer, Sprinter, Explorer, Sky Learner" },
    { i: "trophy", t: t("Bimbingan Lomba"), d: t("Latihan dan simulasi lomba bahasa Inggris, disusun per jenjang kelas dari SD sampai SMA."), c: "#F97316",
      who: t("Untuk siswa SD, SMP, dan SMA yang ingin siap menghadapi olimpiade dan lomba bahasa Inggris."),
      list: [t("5 level lomba: Kelas 1–2, 3–4, 5–6, 7–9, dan 10–12"), t("Latihan ala lomba, dari mengeja sampai naskah simulasi lengkap"), t("Hitung mundur lomba, pendaftaran, dan papan peringkat")],
      units: "Spelling Cup, Storytelling Challenge" },
    { i: "cap", t: t("Bimbingan Materi Sekolah"), d: t("Pendampingan materi pelajaran sekolah untuk melengkapi kursus. Sedang disiapkan."), c: "#0B6B3A", soon: true,
      who: t("Program berikutnya untuk membantu siswa dengan materi pelajaran di sekolah. Detailnya menyusul."),
      list: [t("Pendampingan materi sekolah"), t("Sejalan dengan level belajar di Englizilla"), t("Informasi lengkap segera menyusul")],
      units: "" },
    { i: "eye", t: t("Pantauan Orang Tua"), d: t("Lihat progres, skor tes, dan aktivitas belajar anak dalam satu layar yang gampang dibaca."), c: "#00B159", parent: true,
      who: t("Untuk orang tua yang ingin mendampingi belajar anak di rumah tanpa harus ikut belajar."),
      list: [t("Progres keseluruhan dan unit yang sedang dikerjakan"), t("Skor terbaru dan rata-rata"), t("Rutinitas minggu ini dan saran untuk di rumah")],
      units: "" },
  ];
  const L = lang === "en" ? 1 : 0;
  const checks = [t("10 soal, sekitar 6 menit"), t("Hasil langsung keluar"), t("Tanpa daftar")];
  return (
    <div>
      <PublicNav go={go} active="home" />
      <section className="dots">
        <div className="max-w-5xl mx-auto px-4 pt-8 pb-12 md:pt-14 md:pb-16 grid md:grid-cols-[1.1fr_.9fr] gap-6 items-center">
          <div className="rise">
            <span className="inline-flex items-center gap-2 bg-white border-2 border-forest/15 rounded-full px-3 py-1 text-sm font-bold text-forest"><Icon n="star" className="w-4 h-4 text-orange" />{t("Belajar Bahasa Inggris yang bikin ketagihan")}</span>
            <h1 className="mt-4 font-display font-bold text-forest text-[2.6rem] leading-[1.02] sm:text-6xl">
              Bring Out <br className="hidden sm:block" />The <span className="relative inline-block text-brand">Best<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8q15-8 29 0t29 0 29 0 29 0" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" /></svg></span> in You!
            </h1>
            <p className="mt-5 text-lg text-ink/80 max-w-md font-semibold">{t("Mulai dari tes penempatan singkat, lanjut belajar unit demi unit, lalu tantang dirimu di olimpiade. Anak senang, orang tua tenang.")}</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
              <Btn tone="orange" size="lg" onClick={() => go("test")} className="pulse-o">{t("Coba Placement Test Gratis")}<Icon n="arrow" className="w-5 h-5" /></Btn>
              <Btn tone="white" size="lg" onClick={() => go("login")}>{t("Masuk (Siswa / Orang Tua)")}</Btn>
            </div>
            <p className="mt-4"><a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-display font-semibold text-forest underline underline-offset-4 decoration-brand decoration-2"><Icon n="chat" className="w-5 h-5 text-brand" />{t("Tanya admin lewat WhatsApp")}</a></p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-forest">
              {checks.map((c) => <li key={c} className="flex items-center gap-1.5"><span className="w-5 h-5 rounded-full bg-brand text-white grid place-items-center"><Icon n="check" className="w-3 h-3" sw={3.5} /></span>{c}</li>)}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-4 rounded-[3rem] bg-mint border-2 border-forest/10 rotate-3" />
            <div className="absolute inset-4 rounded-[3rem] bg-brand/15 -rotate-3" />
            <div className="relative float px-10 pt-6"><Mascot3D className="w-full h-auto drop-shadow-[0_14px_0_rgba(11,107,58,.12)]" /></div>
            <div className="absolute top-6 -left-1 sm:-left-4 bg-white card px-3 py-2 !rounded-2xl pop flex items-center gap-2" style={{ animationDelay: ".3s" }}><Icon n="flame" className="w-5 h-5 text-orange" /><span className="font-display font-semibold text-forest text-sm">{t("7 hari beruntun")}</span></div>
            <div className="absolute bottom-10 -right-1 sm:-right-4 bg-white card px-3 py-2 !rounded-2xl pop flex items-center gap-2" style={{ animationDelay: ".5s" }}><Icon n="star" className="w-5 h-5 text-sun" /><span className="font-display font-semibold text-forest text-sm">+25 XP</span></div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pt-12" id="kelas">
        <h2 className="font-display font-bold text-forest text-3xl sm:text-4xl">{t("Pilih kelasmu")}</h2>
        <p className="mt-2 font-semibold text-ink/70 max-w-xl">{t("Kelas Bahasa Inggris tersedia dalam tiga pilihan. Kelas lain bisa didaftarkan lewat admin.")}</p>
        <div className="mt-6 grid gap-3">
          {ENG_CLASSES.map((c) => (
              <button key={c.k} onClick={() => setCls(c)} className="chip card pcard p-4 sm:p-5 flex items-center gap-4 text-left cursor-pointer w-full">
                <div className="pic w-14 h-14 shrink-0 rounded-2xl text-white grid place-items-center shadow-[0_4px_0_0_rgba(0,0,0,.18)]" style={{ background: c.c }}><Icon n={c.i} className="w-7 h-7" /></div>
                <div className="flex-1 min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-display font-semibold text-xl text-forest">{c.t[L]}</h3>{c.tag && <span className="text-[11px] font-extrabold bg-mint text-forest rounded-full px-2 py-0.5">{c.tag[L]}</span>}</div><p className="mt-1 font-semibold text-ink/75">{c.d[L]}</p></div>
                <span className="parr text-orange shrink-0"><Icon n="arrow" className="w-5 h-5" /></span>
              </button>
            ))}
        </div>
        <h3 className="mt-8 font-display font-semibold text-xl text-forest">{t("Kelas lainnya")}</h3>
        <div className="mt-3 grid sm:grid-cols-2 gap-3">
          {OTHER_CLASSES.map((c) => (
              <button key={c.k} onClick={() => setCls(c)} className="chip card pcard p-4 sm:p-5 flex items-center gap-4 text-left cursor-pointer w-full">
                <div className="pic w-14 h-14 shrink-0 rounded-2xl text-white grid place-items-center shadow-[0_4px_0_0_rgba(0,0,0,.18)]" style={{ background: c.c }}><Icon n={c.i} className="w-7 h-7" /></div>
                <div className="flex-1 min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-display font-semibold text-xl text-forest">{c.t[L]}</h3>{c.tag && <span className="text-[11px] font-extrabold bg-mint text-forest rounded-full px-2 py-0.5">{c.tag[L]}</span>}</div><p className="mt-1 font-semibold text-ink/75">{c.d[L]}</p></div>
                <span className="parr text-orange shrink-0"><Icon n="arrow" className="w-5 h-5" /></span>
              </button>
            ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12" id="levels">
        <h2 className="font-display font-bold text-forest text-3xl sm:text-4xl">{t("Tujuh level, satu jalur naik")}</h2>
        <p className="mt-2 font-semibold text-ink/70 max-w-xl">{t("Terinspirasi Cambridge English Young Learners dan CEFR. Setiap pelajar mulai dari level yang pas.")}</p>
        <div className="mt-8 grid gap-8">
          {STAGES.map((st, si) => (
            <div key={si}>
              <h3 className="font-display font-semibold text-xl text-forest"><span className="inline-block bg-mint border-2 border-forest/10 rounded-full px-3 py-1 text-base">{t(st[0], st[1])}</span></h3>
              <ol className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CEFR_LEVELS.filter((lv) => lv.stage === si).map((lv) => (
                  <li key={lv.n} className="card p-4">
                    <div className="flex items-center justify-between"><span className="w-9 h-9 rounded-full bg-brand text-white grid place-items-center font-display font-bold shadow-[0_3px_0_0_#0B6B3A]">{lv.n}</span><span className="text-xs font-extrabold bg-mint text-forest rounded-full px-2.5 py-1">{lv.cefr}</span></div>
                    <h4 className="mt-3 font-display font-semibold text-xl text-forest">{lv.id}</h4>
                    <p className="mt-1 text-sm font-semibold text-ink/75">{t(lv.focus[0], lv.focus[1])}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-orange text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_5px_0_0_#B8470A]">
          <div><h3 className="font-display font-semibold text-xl">{t("Belum tahu levelmu?")}</h3><p className="text-sm font-semibold text-white/90">{t("Placement test 10 soal akan menunjukkan titik mulai yang pas.")}</p></div>
          <Btn tone="white" size="sm" className="self-start" onClick={() => go("test")}>{t("Cari levelku")}<Icon n="arrow" className="w-4 h-4" /></Btn>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="font-display font-semibold text-forest mr-1">{t("5 skill di setiap level")}:</span>
          {SKILLS.map((k) => <span key={k[1]} className="text-sm font-bold bg-white border-2 border-forest/10 rounded-full px-3 py-1 text-forest">{t(k[0], k[1])}</span>)}
        </div>
      </section>

      <section className="bg-mint border-y-2 border-forest/10">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <h2 className="font-display font-bold text-forest text-3xl sm:text-4xl">{t("Cara belajar di Englizilla")}</h2>
          <p className="mt-2 font-semibold text-ink/70 max-w-xl">{t("Pilih jalurmu. Orang tua bisa ikut memantau dari dashboard khusus.")}</p>
          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            {programs.map((p, i) => (
              <button key={p.i} onClick={() => setSel(p)} className="chip card pcard p-5 flex gap-4 text-left cursor-pointer rise" style={{ animationDelay: `${i * 70}ms` }}>
                <div className="pic w-14 h-14 shrink-0 rounded-2xl text-white grid place-items-center shadow-[0_4px_0_0_rgba(0,0,0,.18)]" style={{ background: p.c }}><Icon n={p.i} className="w-7 h-7" /></div>
                <div className="flex-1"><h3 className="font-display font-semibold text-xl text-forest">{p.t}{p.soon && <span className="ml-2 align-middle text-[11px] font-extrabold bg-sun/70 text-[#6B4A00] rounded-full px-2 py-0.5">{t("Segera hadir")}</span>}</h3><p className="mt-1 font-semibold text-ink/75">{p.d}</p><span className="mt-3 inline-flex items-center gap-1 font-display font-semibold text-orange">{t("Lihat detail")}<span className="parr"><Icon n="arrow" className="w-4 h-4" /></span></span></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="max-w-5xl mx-auto px-4 pt-12">
        <div className="rounded-[2rem] border-2 border-dashed border-orange bg-white p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 bg-sun text-[#5A3F00] rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider"><Icon n="gift" className="w-4 h-4" />{t("Segera hadir 2027")}</span>
          <h2 className="mt-3 font-display font-bold text-forest text-3xl">{t("Toko printable Englizilla")}</h2>
          <p className="mt-2 font-semibold text-ink/75 max-w-xl">{t("Bahan belajar siap cetak untuk dipakai di rumah dan di kelas.")}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{[[t("Materi belajar")], [t("Flashcard")], [t("Mainan edukasi")], [t("Buku pelajaran")], [t("Buku cerita")]].map((x) => <li key={x[0]} className="text-sm font-bold bg-mint border-2 border-forest/10 rounded-full px-3 py-1 text-forest">{x[0]}</li>)}</ul>
          <a href={waLink(t("Halo admin Englizilla, kabari saya kalau printable sudah tersedia."))} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-5"><Icon n="chat" className="w-5 h-5" />{t("Kabari saya lewat WhatsApp")}</a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="card p-6 sm:p-8 grid md:grid-cols-[1fr_auto] gap-6 items-center !bg-forest !border-forest !shadow-[0_6px_0_0_#064a27] text-white">
          <div>
            <h2 className="font-display font-bold text-3xl">{t("Belum tahu mulai dari mana?")}</h2>
            <p className="mt-2 font-semibold text-white/85 max-w-lg">{t("Tes singkat ini membantu menentukan level dan unit pertama yang pas untukmu.")}</p>
          </div>
          <Btn tone="orange" size="lg" onClick={() => go("test")}>{t("Mulai Tes")}</Btn>
        </div>
      </section>
      {sel && (
        <Modal title={sel.t} onClose={() => setSel(null)}>
          <p className="font-semibold text-ink/80">{sel.who}</p>
          <ul className="mt-4 grid gap-2">{sel.list.map((x) => <li key={x} className="flex gap-2 font-bold text-forest"><span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-brand text-white grid place-items-center"><Icon n="check" className="w-3 h-3" sw={3.5} /></span>{x}</li>)}</ul>
          {sel.units && <p className="mt-4 text-sm font-bold text-forest/70 bg-mint rounded-xl px-3 py-2">{t("Contoh materi")}: {sel.units}</p>}
          <div className="mt-5 grid gap-3">
            {sel.parent
              ? <Btn tone="orange" size="lg" onClick={() => { setSel(null); demoParent(); }}>{t("Lihat Demo Dashboard Orang Tua")}<Icon n="arrow" className="w-5 h-5" /></Btn>
              : <Btn tone="orange" size="lg" onClick={() => { setSel(null); go("test"); }}>{t("Coba Placement Test Gratis")}<Icon n="arrow" className="w-5 h-5" /></Btn>}
            <Btn tone="white" onClick={() => { setSel(null); go("login"); }}>{t("Masuk (Siswa / Orang Tua)")}</Btn>
          </div>
        </Modal>
      )}
      {cls && <ClassModal c={cls} onClose={() => setCls(null)} go={go} />}
      <WaFloat />
      <footer className="bg-brand text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col items-center text-center gap-3">
          <img src={ASSETS.LOCKUP_WHITE} alt="Englizilla. Bring Out The Best in You!" className="w-44 h-auto" draggable="false" />
          <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" className="btn btn-white btn-sm"><Icon n="chat" className="w-4 h-4" />{t("Hubungi admin lewat WhatsApp")}</a>
          <p className="text-sm font-bold text-white/85">{t("Prototipe dengan data contoh.")}</p>
        </div>
      </footer>
    </div>
  );
}

