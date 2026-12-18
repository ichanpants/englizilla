import { useL } from "../i18n";
import { Icon } from "./ui/Icon";
import { Brand } from "./ui/Brand";
import { LangSwitch } from "./ui/LangSwitch";
import { Btn } from "./ui/Btn";

export function PublicNav({ go, active }) {
  const { t } = useL();
  return (
    <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b-2 border-forest/10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <Brand onClick={() => go("home")} />
        <nav className="flex items-center gap-2 sm:gap-3">
          {active !== "test" && <button onClick={() => go("test")} className="hidden md:block font-display font-semibold text-forest px-3 py-2 rounded-xl hover:bg-white">Placement Test</button>}
          <LangSwitch />
          <Btn tone="white" size="sm" onClick={() => go("login")}><Icon n="cap" className="w-4 h-4" />{t("Masuk")}<span className="hidden lg:inline">{t(" (Siswa / Orang Tua)")}</span></Btn>
        </nav>
      </div>
    </header>
  );
}

