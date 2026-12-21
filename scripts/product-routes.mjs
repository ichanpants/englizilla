// Setelah build: salin index.html ke dist/printable/<slug>/index.html untuk tiap produk,
// supaya alamat produk dilayani dengan status 200 (bukan lewat 404.html) di GitHub Pages.
import { copyFileSync, mkdirSync } from "node:fs";
import { PRODUCTS } from "../src/data/products.js";

for (const p of PRODUCTS) {
  const dir = `dist/printable/${p.slug}`;
  mkdirSync(dir, { recursive: true });
  copyFileSync("dist/index.html", `${dir}/index.html`);
  console.log(`rute produk: /printable/${p.slug}/`);
}
