import { useL } from "../../i18n";

function FlagID() {
  return (
    <svg viewBox="0 0 24 16" className="w-5 h-[14px] rounded-[3px] shrink-0" aria-hidden="true">
      <rect width="24" height="8" fill="#E70011" />
      <rect y="8" width="24" height="8" fill="#fff" />
      <rect width="24" height="16" rx="3" fill="none" stroke="#0B6B3A" strokeOpacity=".25" />
    </svg>
  );
}
function FlagEN() {
  return (
    <svg viewBox="0 0 60 30" className="w-5 h-[14px] rounded-[3px] shrink-0" aria-hidden="true" preserveAspectRatio="none">
      <clipPath id="fl-en"><rect width="60" height="30" /></clipPath>
      <g clipPath="url(#fl-en)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2.5" />
        <path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useL();
  return (
    <div className="lang" role="group" aria-label="Language / Bahasa">
      <button aria-pressed={lang === "id"} onClick={() => setLang("id")} aria-label="Bahasa Indonesia" className="inline-flex items-center gap-1.5"><FlagID /><span className="hidden sm:inline">ID</span></button>
      <button aria-pressed={lang === "en"} onClick={() => setLang("en")} aria-label="English" className="inline-flex items-center gap-1.5"><FlagEN /><span className="hidden sm:inline">EN</span></button>
    </div>
  );
}
