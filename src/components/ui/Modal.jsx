import { useEffect } from "react";
import { useL } from "../../i18n";
import { Icon } from "./Icon";

export function Modal({ title, onClose, children }) {
  const { t } = useL();
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-forest/50" onClick={onClose} />
      <div className="card relative w-full max-w-md p-6 pop">
        <button onClick={onClose} className="absolute top-4 right-4 text-forest/60 hover:text-forest" aria-label={t("Tutup")}><Icon n="x" /></button>
        <h3 className="font-display font-bold text-2xl text-forest pr-8 mb-3">{title}</h3>
        {children}
      </div>
    </div>
  );
}
