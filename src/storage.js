import { STORE_KEY } from "./config";
import { INITIAL } from "./data/initialState";

// Sementara disimpan di localStorage. Nanti diganti database (lihat HANDOFF.md).
export function loadBoot() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { /* abaikan */ }
  const boot = saved && saved.lessons ? saved : { ...INITIAL };
  return { ...INITIAL, ...boot };
}

export function saveState(s) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ }
}
