import { useState, useEffect, useMemo } from "react";
import { LangCtx, makeT } from "./i18n";
import { saveState } from "./storage";
import { Home } from "./pages/Home";
import { PlacementTest } from "./pages/PlacementTest";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { Toasts } from "./components/ui/Toasts";

export function App({ boot }) {
  const [s, setS] = useState(boot);
  const [toasts, setToasts] = useState([]);
  const lang = s.lang === "en" ? "en" : "id";
  const t = useMemo(() => makeT(lang), [lang]);
  const setLang = (l) => setS((p) => ({ ...p, lang: l }));
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const toast = (msg, tone = "g") => {
    const id = Math.random();
    setToasts((x) => [...x.slice(-2), { id, msg, tone }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), 2600);
  };
  useEffect(() => { saveState(s); }, [s]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [s.view]);
  const go = (view) => setS((p) => ({ ...p, view }));
  const login = (role) => { setS((p) => ({ ...p, session: role, view: "app" })); toast(role === "parent" ? t("Selamat datang, Bunda!") : t("Selamat datang kembali, Kayla!")); };
  const logout = () => { setS((p) => ({ ...p, session: null, view: "home" })); toast(t("Sampai jumpa!"), "d"); };
  let view = s.view;
  if (view === "app" && !s.session) view = "login";
  return (
    <LangCtx.Provider value={{ lang, t, setLang }}>
      {view === "home" && <Home go={go} demoParent={() => login("parent")} />}
      {view === "test" && <PlacementTest go={go} />}
      {view === "login" && <Login go={go} onLogin={login} />}
      {view === "app" && <Dashboard s={s} setS={setS} toast={toast} logout={logout} goHome={() => go("home")} />}
      <Toasts items={toasts} />
    </LangCtx.Provider>
  );
}
