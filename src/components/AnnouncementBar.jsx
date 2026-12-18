import { useL } from "../i18n";
import { ANNOUNCEMENT } from "../config";
import { Icon } from "./ui/Icon";

// Bar pengumuman berteks berjalan. Teks diulang 4x agar gulungannya mulus di layar lebar.
export function AnnouncementBar({ go }) {
  const { t, lang } = useL();
  const text = ANNOUNCEMENT[lang === "en" ? 1 : 0];
  return (
    <div className="bg-forest text-white" role="region" aria-label={t("Pengumuman", "Announcement")}>
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-3">
        <Icon n="star" className="w-5 h-5 text-sun shrink-0" />
        <div className="ticker flex-1 min-w-0 font-semibold text-sm sm:text-base" tabIndex={0}>
          <div className="ticker-track">
            {[0, 1, 2, 3].map((k) => <span key={k} className="pr-16" aria-hidden={k > 0 ? "true" : undefined}>{text}</span>)}
          </div>
        </div>
        <button onClick={() => go("register")} className="btn btn-orange btn-sm shrink-0 !py-1.5">{t("Registrasi Ulang", "Re-register")}</button>
      </div>
    </div>
  );
}
