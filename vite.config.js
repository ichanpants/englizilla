import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dukung Safari/iOS lama (mis. MacBook yang belum diperbarui). Tanpa ini, hasil build menulis
// "@media (width>=1024px)" yang tidak dikenal Safari < 16.4, sehingga layar lebar tampil seperti HP.
const OLD_BROWSERS = ["es2020", "safari14", "chrome87", "firefox78", "edge88"];

// base diisi saat deploy ke GitHub Pages (project page berada di /englizilla/)
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  build: { target: OLD_BROWSERS, cssTarget: OLD_BROWSERS },
});
