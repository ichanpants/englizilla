import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { loadBoot } from "./storage";
import { captureUtm } from "./lib/tracking";

captureUtm();
const boot = loadBoot();
// Alamat halaman produk: /printable/?p=<slug>, /printable/<slug>, atau /printable/ (daftar).
const pm = window.location.pathname.match(/\/printable(?:\/([\w-]+))?\/?$/);
if (pm) { boot.view = "product"; boot.product = new URLSearchParams(window.location.search).get("p") || pm[1] || null; }
else if (boot.view === "product") boot.view = "home";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App boot={boot} />
  </StrictMode>
);
