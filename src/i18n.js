import { useContext, createContext } from "react";
import { EN } from "./locales/en";

export const DEFAULT_LANG = "id";

// t("teks Indonesia") -> teks Inggris dari locales/en.js bila bahasa EN.
// t("teks ID", "text EN") tetap didukung untuk kalimat dinamis (template string).
export const makeT = (lang) => (id, en) => (lang === "en" ? (en ?? EN[id] ?? id) : id);

export const LangCtx = createContext({ lang: DEFAULT_LANG, t: (a) => a, setLang: () => {} });
export const useL = () => useContext(LangCtx);
