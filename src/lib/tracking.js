// Pelacakan iklan: UTM disimpan selama sesi, Meta Pixel hanya aktif bila VITE_META_PIXEL_ID diisi.
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
const KEY = "englizilla-utm";

export function captureUtm() {
  try {
    const q = new URLSearchParams(window.location.search);
    const got = {};
    UTM_KEYS.forEach((k) => { const v = q.get(k); if (v) got[k] = v.slice(0, 120); });
    if (Object.keys(got).length) sessionStorage.setItem(KEY, JSON.stringify(got));
  } catch (e) { /* abaikan */ }
}
export function getUtm() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
}
// Tambahkan UTM tersimpan ke tautan checkout (tanpa menimpa parameter yang sudah ada di tautan).
export function withUtm(url) {
  try {
    const u = new URL(url);
    Object.entries(getUtm()).forEach(([k, v]) => { if (!u.searchParams.has(k)) u.searchParams.set(k, v); });
    return u.toString();
  } catch (e) { return url; }
}

const PIXEL = import.meta.env.VITE_META_PIXEL_ID;
let pixelReady = false;
function initPixel() {
  if (!PIXEL || pixelReady || !/^\d{6,20}$/.test(PIXEL)) return false;
  pixelReady = true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq("init", PIXEL);
  return true;
}
export function track(event, data) {
  if (!initPixel() && !window.fbq) return;
  window.fbq("track", event, data);
}
