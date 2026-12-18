import { waLink } from "../config";
import { useL } from "../i18n";
import { Icon } from "./ui/Icon";

export function WaFloat() {
  const { t } = useL();
  return (
    <a href={waLink(t("Halo admin Englizilla, saya ingin bertanya."))} target="_blank" rel="noopener noreferrer" aria-label={t("Tanya admin lewat WhatsApp")} className="btn btn-green fixed z-30 right-4 bottom-4 !rounded-full !px-4 !py-3">
      <Icon n="chat" className="w-6 h-6" /><span className="hidden sm:inline">{t("Tanya Admin")}</span>
    </a>
  );
}
