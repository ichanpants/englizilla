// Setelah build: buat berkas nyata untuk /printable/ supaya halaman produk dilayani dengan status 200
// (bukan lewat 404.html) di GitHub Pages. Produk baru memakai /printable/?p=<slug>, jadi tidak perlu build ulang.
import { copyFileSync, mkdirSync } from "node:fs";

for (const dir of ["dist/printable", "dist/printable/english-for-kids"]) {
  mkdirSync(dir, { recursive: true });
  copyFileSync("dist/index.html", `${dir}/index.html`);
}
