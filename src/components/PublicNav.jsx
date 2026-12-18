import { useState, useEffect } from "react";
import { useL } from "../i18n";
import { Icon } from "./ui/Icon";
import { Brand } from "./ui/Brand";
import { LangSwitch } from "./ui/LangSwitch";
import { Btn } from "./ui/Btn";

const linkCls = "font-display font-semibold text-forest px-3 py-2 rounded-xl hover:bg-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-forest";

export function PublicNav({ go, active }) {
  const { t } = useL();
  const [open, setOpen] = useState(false);
  const home = active === "home";
  // Tautan anchor hanya ada di beranda; di halaman lain cukup Placement Test dan Masuk.
  const anchors = home ? [["#kelas", t("Pilih kelasmu")], ["#levels", t("Level")], ["#galeri", t("Galeri")]] : [];

  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const pick = (fn) => () => { setOpen(false); fn(); };

  return (
    <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b-2 border-forest/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <Brand onClick={() => go("home")} />
        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Menu">
          <div className="hidden md:flex items-center">
            {anchors.map(([href, label]) => <a key={href} href={href} className={linkCls}>{label}</a>)}
            {active !== "test" && <button onClick={() => go("test")} className={linkCls}>Placement Test</button>}
          </div>
          <LangSwitch />
          <Btn tone="white" size="sm" className="!hidden md:!inline-flex" onClick={() => go("login")}><Icon n="cap" className="w-4 h-4" />{t("Masuk")}<span className="hidden lg:inline">{t(" (Siswa / Orang Tua)")}</span></Btn>
          <Btn tone="white" size="sm" className="md:!hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <Icon n={open ? "x" : "menu"} className="w-5 h-5" /><span className="sr-only">Menu</span>
          </Btn>
        </nav>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 top-16 z-20 bg-forest/30 md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
          <div id="mobile-menu" className="absolute inset-x-0 top-full z-30 px-4 pb-4 md:hidden">
            <ul className="card pop p-2 grid gap-1">
              {anchors.map(([href, label]) => (
                <li key={href}><a href={href} onClick={() => setOpen(false)} className="block w-full px-4 py-3 rounded-2xl font-display font-semibold text-lg text-forest hover:bg-mint">{label}</a></li>
              ))}
              {active !== "test" && <li><button onClick={pick(() => go("test"))} className="block w-full text-left px-4 py-3 rounded-2xl font-display font-semibold text-lg text-forest hover:bg-mint">Placement Test</button></li>}
              <li className="p-2"><Btn tone="orange" className="w-full" onClick={pick(() => go("login"))}><Icon n="cap" className="w-5 h-5" />{t("Masuk (Siswa / Orang Tua)")}</Btn></li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}
