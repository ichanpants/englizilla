import { waLink } from "../config";
import { ASSETS } from "../assets";
import { useL } from "../i18n";

export function WaFloat() {
  const { t } = useL();
  return (
    <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" aria-label={t("Tanya admin lewat WhatsApp")}
      className="fixed z-30 right-4 bottom-4 flex items-center gap-2 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest rounded-full">
      <span className="hidden sm:inline-flex items-center rounded-full bg-white border-2 border-forest/15 shadow-[0_3px_0_0_#D3E8DA] px-4 py-2 font-display font-semibold text-forest group-hover:-translate-y-0.5 transition">{t("Tanya Admin")}</span>
      <span className="relative block w-14 h-14 rounded-full ring-[3px] ring-white shadow-[0_4px_0_0_#0B6B3A,0_8px_18px_rgba(11,107,58,.25)] group-hover:-translate-y-0.5 transition">
        <img src={ASSETS.ADMIN} alt="" width="56" height="56" className="w-full h-full rounded-full object-cover" draggable="false" />
        <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-brand ring-2 ring-white" aria-hidden="true" />
      </span>
    </a>
  );
}
