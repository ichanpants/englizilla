import { useL } from "../i18n";
import { ASSETS } from "../assets";
import { waLink, INSTAGRAM_URL, FACEBOOK_URL, TIKTOK_URL, LKP_LABEL, SK_DIKNAS } from "../config";
import { CEFR_LEVELS } from "../data/levels";
import { ENG_CLASSES, OTHER_CLASSES } from "../data/classes";
import { Icon } from "./ui/Icon";

const SOCIALS = [
  { k: "instagram", label: "Instagram", href: INSTAGRAM_URL, bg: "linear-gradient(45deg,#FEDA75,#FA7E1E 30%,#D62976 60%,#962FBF 80%,#4F5BD5)",
    icon: <><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="16.8" cy="7.2" r="1.1" fill="#fff" /></> },
  { k: "facebook", label: "Facebook", href: FACEBOOK_URL, bg: "#1877F2",
    icon: <path fill="#fff" d="M13.5 21v-7.5h2.5l.5-3h-3V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.2H8.3v3h2.5V21z" /> },
  { k: "tiktok", label: "TikTok", href: TIKTOK_URL, bg: "#000",
    icon: <path fill="#fff" d="M16.2 3c.3 2.3 1.6 3.7 3.8 3.9v3c-1.3.1-2.6-.3-3.8-1v5.800c0 3.100-2.300 5.300-5.200 5.300-3 0-5.300-2.200-5.300-5.200 0-3.300 2.700-5.500 6-5.100v3.100c-1.600-.3-2.900.7-2.900 2.100 0 1.200 1 2.200 2.200 2.200 1.400 0 2.300-1 2.300-2.500V3h2.900z" /> },
];

const linkCls = "font-semibold text-white/80 hover:text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded";

export function Footer({ go, onClass }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const classes = [...ENG_CLASSES, ...OTHER_CLASSES];
  return (
    <footer className="bg-forest text-white">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <img src={ASSETS.LOCKUP_WHITE} alt="Englizilla. Bring Out The Best in You!" className="w-44 h-auto" draggable="false" />
          <p className="font-semibold text-white/80 max-w-xs">{t("Belajar bahasa Inggris dengan tutor yang dekat dan latihan yang menyenangkan.")}</p>
          <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" className="btn btn-white btn-sm"><Icon n="chat" className="w-4 h-4" />{t("Hubungi admin lewat WhatsApp")}</a>
        </div>

        <nav aria-label={t("Jelajahi")}>
          <h3 className="font-display font-bold text-lg">{t("Jelajahi")}</h3>
          <ul className="mt-4 grid gap-2.5">
            <li><button className={linkCls} onClick={() => go("test")}>{t("Coba Placement Test Gratis")}</button></li>
            <li><button className={linkCls} onClick={() => go("login")}>{t("Masuk")}</button></li>
            <li><a className={linkCls} href="#kelas">{t("Pilih kelasmu")}</a></li>
            <li><a className={linkCls} href="#levels">{t("Tujuh level, satu jalur naik")}</a></li>
            <li><a className={linkCls} href="#galeri">{t("Galeri")}</a></li>
          </ul>
        </nav>

        <nav aria-label={t("Program Kelas")}>
          <h3 className="font-display font-bold text-lg">{t("Program Kelas")}</h3>
          <ul className="mt-4 grid gap-2.5">
            {classes.map((c) => <li key={c.k}><button className={`${linkCls} text-left`} onClick={() => onClass(c)}>{c.t[L]}</button></li>)}
          </ul>
        </nav>

        <div>
          <h3 className="font-display font-bold text-lg">{t("Ikuti Kami")}</h3>
          <ul className="mt-4 flex gap-3">
            {SOCIALS.map((s) => (
              <li key={s.k}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} Englizilla`} className="w-11 h-11 rounded-full grid place-items-center ring-2 ring-white/20 hover:ring-white/60 hover:-translate-y-0.5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" style={{ background: s.bg }}>
                  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">{s.icon}</svg>
                </a>
              </li>
            ))}
          </ul>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-block mt-3`}>@englizilla_id</a>
          <h3 className="font-display font-bold text-lg mt-8">{t("Level")}</h3>
          <p className="mt-2 text-sm font-semibold text-white/70">{CEFR_LEVELS.map((l) => l.id).join(" · ")}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-4 pt-5 pb-20 sm:pb-5 grid gap-2 justify-items-center text-center text-sm font-semibold text-white/65">
          <p>{LKP_LABEL[L]}<br className="sm:hidden" /><span className="hidden sm:inline"> · </span>{SK_DIKNAS}</p>
          <p>© {new Date().getFullYear()} Englizilla. {t("Semua hak dilindungi.")} · <button className={linkCls} onClick={() => go("privacy")}>{t("Kebijakan Privasi", "Privacy Policy")}</button></p>
          <a href="https://ichanz.web.id" target="_blank" rel="noopener" title={t("Mau dibuatkan website seperti ini?", "Want a website like this?")} className="text-xs font-semibold text-white/45 hover:text-white/90 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded">&lt;/&gt; {t("Web oleh", "Website by")} ichanz.web.id</a>
        </div>
      </div>
    </footer>
  );
}
