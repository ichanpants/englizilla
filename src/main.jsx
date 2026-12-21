import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { loadBoot } from "./storage";
import { captureUtm } from "./lib/tracking";

captureUtm();
const boot = loadBoot();
// Alamat langsung ke halaman produk: /printable/<slug>
const pm = window.location.pathname.match(/\/printable\/([\w-]+)\/?$/);
if (pm) { boot.view = "product"; boot.product = pm[1]; }

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App boot={boot} />
  </StrictMode>
);
