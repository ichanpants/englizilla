import { useEffect, useState } from "react";
import { useL } from "../i18n";
import { waLink } from "../config";
import { fetchProduct, listProducts, productUrl } from "../lib/productsApi";
import { withUtm, track } from "../lib/tracking";
import { Icon } from "../components/ui/Icon";
import { PublicNav } from "../components/PublicNav";
import { Footer } from "../components/Footer";

// Halaman penjualan produk (printable/buku). Isinya diatur admin di panel > Produk.
export function ProductPage({ slug, go }) {
  const { t } = useL();
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let alive = true;
    setState({ loading: true });
    (slug ? fetchProduct(slug).then((p) => ({ p })) : listProducts(true).then((list) => ({ list })))
      .then((r) => alive && setState(r)).catch(() => alive && setState({ error: true }));
    return () => { alive = false; };
  }, [slug]);
  const p = state.p;
  useEffect(() => {
    if (!p) return undefined;
    const prev = document.title;
    document.title = `${p.name} | Englizilla`;
    let meta = null;
    if (p.data?.preview || !p.published) { meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex"; document.head.appendChild(meta); }
    track("ViewContent", { content_name: p.name });
    return () => { document.title = prev; if (meta) meta.remove(); };
  }, [p]);

  const shell = (children) => (
    <div className="min-h-screen bg-cream">
      <PublicNav go={go} active="product" />
      <main className="max-w-3xl mx-auto px-4 py-10">{children}</main>
      <Footer go={go} onClass={() => go("home")} />
    </div>
  );
  if (state.loading) return shell(<p className="text-center font-display font-bold text-forest">{t("Memuat…", "Loading…")}</p>);
  if (state.list) return shell(
    <>
      <h1 className="font-display font-bold text-forest text-3xl">{t("Toko printable Englizilla")}</h1>
      {!state.list.length && <p className="mt-3 font-semibold text-ink/70">{t("Produk belum tersedia.", "No products yet.")}</p>}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {state.list.map((x) => (
          <a key={x.id} href={productUrl(x.slug)} className="card overflow-hidden hover:-translate-y-0.5 transition">
            {x.banner_url && <img src={x.banner_url} alt="" className="w-full aspect-[2/1] object-cover" />}
            <p className="p-4 font-display font-bold text-forest">{x.name}<span className="block text-orange">{x.data?.price}</span></p>
          </a>
        ))}
      </div>
    </>
  );
  if (!p) return shell(
    <div className="card p-6 text-center"><p className="font-display font-bold text-forest text-xl">{state.error ? t("Halaman belum bisa dimuat. Coba muat ulang.", "Could not load the page. Please reload.") : t("Produk tidak ditemukan.", "Product not found.")}</p></div>
  );

  const d = p.data || {};
  const cta = d.cta || "Dapatkan Produknya!";
  const buy = p.checkout_url ? withUtm(p.checkout_url) : waLink(d.waMessage || `Halo admin Englizilla, saya mau beli ${p.name}.`);
  const Cta = ({ className = "" }) => (
    <a href={buy} onClick={() => track("InitiateCheckout", { content_name: p.name })} target={p.checkout_url ? undefined : "_blank"} rel="noopener noreferrer" className={`btn btn-orange btn-lg ${className}`}>{cta}<Icon n="arrow" className="w-5 h-5" /></a>
  );
  const List = ({ items, icon, tone }) => (
    <ul className="mt-4 grid gap-3">{(items || []).map((x, i) => (
      <li key={i} className="flex items-start gap-3 font-semibold text-ink/85"><span className={`mt-0.5 w-6 h-6 rounded-full grid place-items-center shrink-0 ${tone}`}><Icon n={icon} className="w-3.5 h-3.5" sw={3.5} /></span><span>{x}</span></li>
    ))}</ul>
  );
  const H2 = ({ children }) => (children ? <h2 className="font-display font-bold text-forest text-2xl sm:text-3xl">{children}</h2> : null);

  return (
    <div className="min-h-screen bg-cream pb-24 md:pb-0">
      {(d.preview || !p.published) && <div className="bg-[#B8470A] text-white text-center text-sm font-extrabold px-4 py-2" role="note">{p.published ? "DRAFT: teks masih contoh." : "BELUM TERBIT: hanya terlihat oleh admin."}</div>}
      <PublicNav go={go} active="product" />
      <main>
        {p.banner_url && <img src={p.banner_url} alt={p.name} className="w-full max-w-5xl mx-auto block md:rounded-b-3xl" />}
        <div className="max-w-3xl mx-auto px-4 py-10 grid gap-10">
          <header className="text-center">
            {d.pre && <p className="font-display font-semibold text-forest/75">{d.pre}</p>}
            <h1 className="font-display font-bold text-forest text-4xl sm:text-5xl leading-tight">{d.headline || p.name}</h1>
            <Cta className="mt-6 w-full sm:w-auto" />
          </header>

          {(d.pains?.length || d.empathy) && <section>
            <H2>{d.painTitle}</H2>
            <List items={d.pains} icon="x" tone="bg-[#FFE8DC] text-[#B8470A]" />
            {d.empathy && <p className="mt-5 font-semibold text-ink/80 whitespace-pre-line">{d.empathy}</p>}
          </section>}

          {d.intro && <section className="card p-6 text-center !bg-mint">
            {d.introLead && <p className="font-display font-semibold text-forest/80">{d.introLead}</p>}
            <p className="font-display font-bold text-forest text-3xl mt-1">{p.name}</p>
            <p className="mt-3 font-semibold text-ink/85 whitespace-pre-line">{d.intro}</p>
          </section>}

          {(d.includes?.length || d.formatNote) && <section>
            <H2>{d.includesTitle}</H2>
            <List items={d.includes} icon="check" tone="bg-brand text-white" />
            {d.formatNote && <p className="mt-5 rounded-2xl border-2 border-forest/15 bg-white px-4 py-3 text-sm font-bold italic text-ink/75">{d.formatNote}</p>}
          </section>}

          {(d.benefits?.length || d.howTo) && <section>
            <H2>{d.benefitsTitle}</H2>
            <List items={d.benefits} icon="heart" tone="bg-[#FFE8DC] text-orange" />
            {d.howTo && <p className="mt-6 font-display font-bold text-forest text-2xl text-center">{d.howTo}</p>}
          </section>}

          <section className="card p-6 sm:p-8 text-center">
            <H2>{d.priceTitle}</H2>
            {d.priceFrom && <p className="mt-3 font-bold text-ink/60">{d.priceFrom}</p>}
            {d.price && <p className="font-display font-bold text-orange text-5xl">{d.price}</p>}
            {d.closing && <p className="mt-4 font-semibold text-ink/80 whitespace-pre-line">{d.closing}</p>}
            <Cta className="mt-5 w-full sm:w-auto" />
          </section>
        </div>
      </main>
      <Footer go={go} onClass={() => go("home")} />
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-forest/10 p-3"><Cta className="w-full" /></div>
    </div>
  );
}
