import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base diisi saat deploy ke GitHub Pages (project page berada di /englizilla/)
export default defineConfig({ base: process.env.VITE_BASE || "/", plugins: [react()] });
