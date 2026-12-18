import { waLink } from "../config";
import { useL } from "../i18n";

// Ilustrasi admin (guru perempuan), datar dan sederhana dengan warna brand.
function TeacherAvatar({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs><clipPath id="wa-av"><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <g clipPath="url(#wa-av)">
        <rect width="64" height="64" fill="#E8F8EE" />
        <path d="M6 66c0-14 11-21 26-21s26 7 26 21z" fill="#0B6B3A" />
        <path d="M25 45.500 32 57l7-11.500z" fill="#fff" />
        <rect x="28" y="37" width="8" height="10" rx="3" fill="#E3AA82" />
        <circle cx="32" cy="9.500" r="5.500" fill="#2B1B14" />
        <path d="M19.500 30c-1.500-13 6-20 12.500-20s14 7 12.500 20c0 8-2 13-5 15l-3-11h-9l-3 11c-3-2-5-7-5-15z" fill="#2B1B14" />
        <ellipse cx="32" cy="29.500" rx="10.500" ry="12" fill="#EDBA93" />
        <path d="M21.500 27c1-8 6-11 11-11 5 0 9 3 10 11-4-2-8-5-11-8-3 4-6 7-10 8z" fill="#2B1B14" />
        <circle cx="27.800" cy="30.500" r="1.300" fill="#2B1B14" />
        <circle cx="36.200" cy="30.500" r="1.300" fill="#2B1B14" />
        <path d="M28.500 36q3.500 3 7 0" fill="none" stroke="#B8603E" strokeWidth="1.600" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function WaFloat() {
  const { t } = useL();
  return (
    <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" aria-label={t("Tanya admin lewat WhatsApp")}
      className="fixed z-30 right-4 bottom-4 flex items-center gap-2 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest rounded-full">
      <span className="hidden sm:inline-flex items-center rounded-full bg-white border-2 border-forest/15 shadow-[0_3px_0_0_#D3E8DA] px-4 py-2 font-display font-semibold text-forest group-hover:-translate-y-0.5 transition">{t("Tanya Admin")}</span>
      <span className="relative block w-14 h-14 rounded-full ring-[3px] ring-white shadow-[0_4px_0_0_#0B6B3A,0_8px_18px_rgba(11,107,58,.25)] group-hover:-translate-y-0.5 transition">
        <TeacherAvatar className="w-full h-full rounded-full" />
        <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-brand ring-2 ring-white" aria-hidden="true" />
      </span>
    </a>
  );
}
