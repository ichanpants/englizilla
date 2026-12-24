import { useEffect, useState } from "react";
import { useL } from "../i18n";
import { Btn } from "../components/ui/Btn";
import { UploadButton } from "../components/ui/UploadButton";
import { listProducts, saveProduct, deleteProduct, productUrl } from "../lib/productsApi";

const field = "mt-1 w-full rounded-xl border-2 border-forest/20 bg-white px-3 py-2 font-bold text-ink focus:border-brand";
const lab = "block font-display font-semibold text-forest text-sm";
// [kunci, label Indonesia, label Inggris, jenis]
const FIELDS = [
  ["pre", "Teks kecil di atas judul", "Small text above the headline"],
  ["headline", "Judul besar", "Headline"],
  ["painTitle", "Judul daftar keluhan", "Pain list title"],
  ["pains", "Daftar keluhan (satu baris satu poin)", "Pains (one per line)", "list"],
  ["empathy", "Kalimat empati", "Empathy paragraph", "area"],
  ["introLead", "Pengantar produk", "Product lead-in"],
  ["intro", "Perkenalan produk", "Product introduction", "area"],
  ["includesTitle", "Judul isi produk", "Contents title"],
  ["includes", "Isi produk (satu baris satu poin)", "Contents (one per line)", "list"],
  ["formatNote", "Catatan format / pengiriman", "Format and delivery note", "area"],
  ["benefitsTitle", "Judul manfaat", "Benefits title"],
  ["benefits", "Manfaat (satu baris satu poin)", "Benefits (one per line)", "list"],
  ["howTo", "Kalimat cara pakai", "How-to line"],
  ["priceTitle", "Judul harga", "Price title"],
  ["priceFrom", "Teks sebelum harga", "Text before price"],
  ["price", "Harga", "Price"],
  ["closing", "Kalimat penutup", "Closing line", "area"],
  ["cta", "Teks tombol beli", "Buy button text"],
  ["waMessage", "Pesan WhatsApp (dipakai bila tautan checkout kosong)", "WhatsApp message (used when there is no checkout link)", "area"],
];
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const EMPTY = { slug: "", name: "", published: false, banner_url: "", checkout_url: "", data: { cta: "Dapatkan Produknya!" } };
// Daftar disimpan sebagai array; di formulir diketik sebagai baris.
const toForm = (p) => ({ ...p, data: Object.fromEntries(Object.entries(p.data || {}).map(([k, v]) => [k, Array.isArray(v) ? v.join("\n") : v])) });
const fromForm = (f) => {
  const data = { preview: !!f.data.preview };
  FIELDS.forEach(([k, , , type]) => { const v = String(f.data[k] || "").trim(); if (v) data[k] = type === "list" ? v.split("\n").map((x) => x.trim()).filter(Boolean) : v; });
  return { id: f.id, slug: f.slug, name: f.name.trim(), published: f.published, banner_url: f.banner_url.trim(), checkout_url: f.checkout_url.trim(), data };
};

export function ProductManager({ toast }) {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  const [rows, setRows] = useState(null);
  const [form, setForm] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const load = async () => { try { setRows(await listProducts()); } catch (e) { setRows([]); toast(t("Produk tidak bisa dimuat.", "Could not load products."), "d"); } };
  useEffect(() => { load(); }, []);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setD = (k, v) => setForm((f) => ({ ...f, data: { ...f.data, [k]: v } }));

  const submit = async (e) => {
    e.preventDefault();
    const row = fromForm(form);
    row.slug = slugify(row.slug || row.name);
    if (!row.name || !row.slug) return setErr(t("Isi nama produk.", "Enter a product name."));
    if (row.checkout_url && !/^https:\/\//.test(row.checkout_url)) return setErr(t("Tautan checkout harus diawali https://", "The checkout link must start with https://"));
    setBusy(true); setErr("");
    try { await saveProduct(row); toast(t("Produk disimpan.", "Product saved."), "g"); setForm(null); load(); }
    catch (x) { setErr(x.code === "23505" ? t("Alamat halaman sudah dipakai produk lain.", "That page address is already used.") : t("Gagal menyimpan produk.", "Could not save the product.")); }
    setBusy(false);
  };
  const toggle = async (r) => { try { await saveProduct({ id: r.id, published: !r.published }); load(); } catch (x) { toast(t("Gagal mengubah status.", "Could not change status."), "d"); } };
  const remove = async (r) => {
    if (!window.confirm(t(`Hapus produk "${r.name}"? Halaman penjualannya ikut hilang dan tidak bisa dikembalikan.`, `Delete "${r.name}"? Its sales page is removed and cannot be restored.`))) return;
    try { await deleteProduct(r.id); toast(t("Produk dihapus.", "Product deleted."), "d"); load(); } catch (x) { toast(t("Gagal menghapus.", "Could not delete."), "d"); }
  };
  const copy = async (slug) => { try { await navigator.clipboard.writeText(productUrl(slug)); toast(t("Alamat disalin.", "Link copied."), "g"); } catch (x) { window.prompt(t("Salin alamat ini:", "Copy this link:"), productUrl(slug)); } };

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display font-bold text-forest text-xl">{t("Produk (halaman penjualan)", "Products (sales pages)")}</h2>
        {!form && <Btn tone="orange" size="sm" onClick={() => { setForm(toForm(EMPTY)); setErr(""); }}>{t("Tambah produk", "Add product")}</Btn>}
      </div>
      <p className="mt-1 text-sm font-bold text-ink/60">{t("File PDF yang dijual diunggah di platform checkout, bukan di sini. Di sini hanya isi halaman penjualannya. Bagian yang dikosongkan tidak ditampilkan.", "Upload the sold PDF to the checkout platform, not here. This only manages the sales page. Empty parts are hidden.")}</p>

      {form && (
        <form onSubmit={submit} className="mt-4 rounded-2xl border-2 border-forest/15 bg-mint/50 p-4 grid gap-3" noValidate>
          <label className={lab}>{t("Nama produk", "Product name")}<input className={field} value={form.name} onChange={(e) => set("name", e.target.value)} /></label>
          <label className={lab}>{t("Alamat halaman (kosongkan agar dibuat dari nama)", "Page address (leave empty to build it from the name)")}
            <input className={field} value={form.slug} onChange={(e) => set("slug", e.target.value)} />
            <span className="block mt-1 font-body text-xs font-bold text-ink/55 break-all">{productUrl(slugify(form.slug || form.name) || "…")}{form.id ? t(" · mengubahnya membuat tautan lama mati", " · changing it breaks old links") : ""}</span></label>
          <div>
            <p className={lab}>{t("Gambar banner (rasio 2:1, mis. 2000×1000)", "Banner image (2:1, e.g. 2000×1000)")}</p>
            {form.banner_url && <img src={form.banner_url} alt={t("Pratinjau banner", "Banner preview")} className="mt-2 w-full max-w-md rounded-xl border-2 border-forest/15" />}
            <div className="mt-2 flex flex-wrap gap-2 items-start">
              <UploadButton accept="image/jpeg,image/png,image/webp" folder="products" label={t("Unggah gambar", "Upload image")} onDone={(url) => set("banner_url", url)} />
              {form.banner_url && <Btn tone="white" size="sm" type="button" onClick={() => set("banner_url", "")}>{t("Lepas gambar", "Remove image")}</Btn>}
            </div>
          </div>
          <label className={lab}>{t("Tautan checkout (Scalev, Mayar, Lynk.id, dll.)", "Checkout link (Scalev, Mayar, Lynk.id, etc.)")}<input className={field} type="url" placeholder="https://" value={form.checkout_url} onChange={(e) => set("checkout_url", e.target.value)} /></label>
          {FIELDS.map(([k, id, en, type]) => (
            <label key={k} className={lab}>{L ? en : id}
              {type ? <textarea className={field} rows={type === "list" ? 4 : 2} value={form.data[k] || ""} onChange={(e) => setD(k, e.target.value)} />
                : <input className={field} value={form.data[k] || ""} onChange={(e) => setD(k, e.target.value)} />}
            </label>
          ))}
          <label className="flex items-center gap-2 font-bold text-ink/80"><input type="checkbox" checked={!!form.data.preview} onChange={(e) => setD("preview", e.target.checked)} className="w-5 h-5 accent-[#00B159]" />{t("Masih contoh (tampilkan pita DRAFT, sembunyikan dari Google)", "Still a sample (show a DRAFT ribbon, hide from Google)")}</label>
          <label className="flex items-center gap-2 font-bold text-ink/80"><input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="w-5 h-5 accent-[#00B159]" />{t("Terbitkan (bisa dibuka siapa saja)", "Publish (visible to everyone)")}</label>
          {err && <p className="text-sm font-extrabold text-[#B8470A]" role="alert">{err}</p>}
          <div className="flex gap-2"><Btn tone="green" size="sm" type="submit" disabled={busy}>{busy ? t("Menyimpan…", "Saving…") : t("Simpan", "Save")}</Btn><Btn tone="white" size="sm" type="button" onClick={() => setForm(null)}>{t("Batal", "Cancel")}</Btn></div>
        </form>
      )}

      {!rows && <p className="mt-4 font-bold text-ink/60">{t("Memuat…", "Loading…")}</p>}
      {rows && (
        <ul className="mt-3 divide-y-2 divide-forest/10">
          {rows.map((r) => (
            <li key={r.id} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="min-w-0 flex-1 basis-56">
                <p className="font-display font-semibold text-forest truncate">{r.name}</p>
                <p className="text-sm font-bold text-ink/60 break-all">/printable/?p={r.slug} · {r.published ? t("Terbit", "Published") : t("Belum terbit", "Not published")}{r.data?.preview ? " · DRAFT" : ""}</p>
              </div>
              <a className="btn btn-white btn-sm" href={productUrl(r.slug)} target="_blank" rel="noopener noreferrer">{t("Lihat", "View")}</a>
              <Btn tone="white" size="sm" onClick={() => copy(r.slug)}>{t("Salin alamat", "Copy link")}</Btn>
              <Btn tone="white" size="sm" onClick={() => toggle(r)}>{r.published ? t("Sembunyikan", "Unpublish") : t("Tayangkan", "Publish")}</Btn>
              <Btn tone="white" size="sm" onClick={() => { setForm(toForm(r)); setErr(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{t("Ubah", "Edit")}</Btn>
              <Btn tone="white" size="sm" onClick={() => remove(r)}>{t("Hapus", "Delete")}</Btn>
            </li>
          ))}
          {!rows.length && <li className="py-6 text-center font-bold text-ink/60">{t("Belum ada produk.", "No products yet.")}</li>}
        </ul>
      )}
    </div>
  );
}
