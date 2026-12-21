import { useState, useEffect, useMemo } from "react";
import { LangCtx, makeT } from "./i18n";
import { saveState } from "./storage";
import { supabase, hasBackend } from "./lib/supabase";
import { fetchProfile, signOut, STAFF_ROLES } from "./lib/auth";
import { Home } from "./pages/Home";
import { PlacementTest } from "./pages/PlacementTest";
import { Login } from "./pages/Login";
import { Staff } from "./pages/Staff";
import { Privacy } from "./pages/Privacy";
import { Pending } from "./pages/Pending";
import { ProductPage } from "./pages/ProductPage";
import { getProduct } from "./data/products";
import { RegisterStudent } from "./pages/RegisterStudent";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { Toasts } from "./components/ui/Toasts";

export function App({ boot }) {
  const [s, setS] = useState(boot);
  const [toasts, setToasts] = useState([]);
  // me: undefined = masih memeriksa sesi, null = belum login, objek = profil pengguna asli (Supabase)
  const [me, setMe] = useState(hasBackend ? undefined : null);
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
  // Keluar dari halaman produk: kembalikan alamat ke beranda.
  useEffect(() => { if (s.view !== "product" && /\/printable\//.test(window.location.pathname)) window.history.replaceState(null, "", import.meta.env.BASE_URL); }, [s.view]);

  // Pulihkan dan pantau sesi Supabase.
  useEffect(() => {
    if (!hasBackend) return undefined;
    let alive = true;
    const sync = async (session) => {
      if (!session) { if (alive) setMe(null); return; }
      const profile = await fetchProfile(session.user.id);
      if (alive) setMe(profile);
    };
    supabase.auth.getSession().then(({ data }) => sync(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => { setTimeout(() => sync(session), 0); });
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);

  const go = (view) => setS((p) => ({ ...p, view }));
  const firstName = (me?.full_name || "").split(" ")[0];
  const login = (role) => {
    setS((p) => ({ ...p, session: role, view: "app" }));
    if (!hasBackend) toast(role === "parent" ? t("Selamat datang, Bunda!") : t("Selamat datang kembali, Kayla!"));
    else toast(t("Berhasil masuk. Selamat datang!", "Signed in. Welcome!"));
  };
  const logout = async () => {
    if (hasBackend) { await signOut(); setMe(null); }
    setS((p) => ({ ...p, session: null, view: "home" }));
    toast(t("Sampai jumpa!"), "d");
  };

  const staff = me && STAFF_ROLES.includes(me.role);
  let view = s.view;
  if (view === "product" && !getProduct(s.product)) view = "home";
  if (me && view === "login") view = "app"; // sudah masuk: langsung ke dashboard
  if (view === "app" && !me && !s.session) view = "login";
  if (view === "app" && hasBackend && me === undefined) view = "loading";
  // Dalam mode Supabase, sesi demo lokal tidak boleh membuka dashboard.
  if (view === "app" && hasBackend && !me) view = "login";
  const dashSession = me ? (me.role === "parent" ? "parent" : "student") : s.session;
  const demoParent = () => setS((p) => ({ ...p, session: "parent", view: "app" }));

  return (
    <LangCtx.Provider value={{ lang, t, setLang }}>
      {view === "home" && <Home go={go} demoParent={demoParent} />}
      {view === "test" && <PlacementTest go={go} />}
      {view === "product" && <ProductPage slug={s.product} go={go} />}
      {view === "privacy" && <Privacy go={go} />}
      {view === "register" && <RegisterStudent go={go} />}
      {view === "login" && <Login go={go} onLogin={login} />}
      {view === "loading" && <div className="min-h-screen bg-cream grid place-items-center font-display font-bold text-forest">{t("Memuat…", "Loading…")}</div>}
      {view === "app" && staff && <Staff me={me} logout={logout} goHome={() => go("home")} toast={toast} />}
      {view === "app" && me && me.role === "student" && me.approved === false && <Pending me={me} logout={logout} goHome={() => go("home")} />}
      {view === "app" && !staff && !(me && me.role === "student" && me.approved === false) && <Dashboard s={{ ...s, session: dashSession }} setS={setS} toast={toast} logout={logout} goHome={() => go("home")} who={firstName} nis={me?.nis} me={me} />}
      <Toasts items={toasts} />
    </LangCtx.Provider>
  );
}
