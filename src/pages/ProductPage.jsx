import { useEffect } from "react";
import { waLink } from "../config";
import { getProduct } from "../data/products";
import { withUtm, track } from "../lib/tracking";
import { Icon } from "../components/ui/Icon";
import { Mascot3D } from "../components/ui/Brand";
import { PublicNav } from "../components/PublicNav";
import { Footer } from "../components/Footer";

// Halaman penjualan satu produk (printable/buku). Isi dari src/data/products.js.
export function ProductPage({ slug, go }) {
  const p = getProduct(slug);
  useEffect(() => {
    if (!p) return undefined;
    const prev = document.title;
    document.title = `${p.name} | Englizilla`;
    let meta = null;
    if (p.draft) { meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex"; document.head.appendChild(meta); }
    track("ViewContent", { content_name: p.name });
    return () => { document.title = prev; if (meta) meta.remove(); };
  }, [p]);
  if (!p) return null;

  const buy = p.checkoutUrl ? withUtm(p.checkoutUrl) : waLink(p.waMessage);
  const onBuy = () => track("InitiateCheckout", { content_name: p.name });
  const Cta = ({ className = "" }) => (
    <a href={buy} onClick={onBuy} target={p.checkoutUrl ? undefined : "_blank"} rel="noopener noreferrer" className={`btn btn-orange btn-lg ${className}`}>{p.cta}<Icon n="arrow" className="w-5 h-5" /></a>
  );
  const List = ({ items, icon, tone }) => (
    <ul className="mt-4 grid gap-3">{items.map((x, i) => (
      <li key={i} className="flex items-start gap-3 font-semibold text-ink/85"><span className={`mt-0.5 w-6 h-6 rounded-full grid place-items-center shrink-0 ${tone}`}><Icon n={icon} className="w-3.5 h-3.5" sw={3.5} /></span><span>{x}</span></li>
    ))}</ul>
  );

  return (
    <div className="min-h-screen bg-cream pb-24 md:pb-0">
      {p.draft && <div className="bg-[#B8470A] text-white text-center text-sm font-extrabold px-4 py-2" role="note">DRAFT: teks contoh, belum untuk publik. Isi di src/data/products.js.</div>}
      <PublicNav go={go} active="product" />
      <main>
        <section className="bg-brand text-white">
          <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14 text-center">
            <Mascot3D className="w-28 h-28 mx-auto float" />
            <p className="font-display font-semibold text-white/90 mt-2">{p.pre}</p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl leading-tight">{p.headline}</h1>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-4 py-10 grid gap-10">
          <section>
            <h2 className="font-display font-bold text-forest text-2xl sm:text-3xl">{p.painTitle}</h2>
            <List items={p.pains} icon="x" tone="bg-[#FFE8DC] text-[#B8470A]" />
            <p className="mt-5 font-semibold text-ink/80">{p.empathy}</p>
          </section>

          <section className="card p-6 text-center !bg-mint">
            <p className="font-display font-semibold text-forest/80">{p.introLead}</p>
            <p className="font-display font-bold text-forest text-3xl mt-1">{p.name}</p>
            <p className="mt-3 font-semibold text-ink/85">{p.intro}</p>
          </section>

          <section>
            <h2 className="font-display font-bold text-forest text-2xl sm:text-3xl">{p.includesTitle}</h2>
            <List items={p.includes} icon="check" tone="bg-brand text-white" />
            <p className="mt-5 rounded-2xl border-2 border-forest/15 bg-white px-4 py-3 text-sm font-bold italic text-ink/75">{p.formatNote}</p>
          </section>

          <section>
            <h2 className="font-display font-bold text-forest text-2xl sm:text-3xl">{p.benefitsTitle}</h2>
            <List items={p.benefits} icon="heart" tone="bg-[#FFE8DC] text-orange" />
            <p className="mt-6 font-display font-bold text-forest text-2xl text-center">{p.howTo}</p>
          </section>

          <section className="card p-6 sm:p-8 text-center">
            <h2 className="font-display font-bold text-forest text-2xl sm:text-3xl">{p.priceTitle}</h2>
            <p className="mt-3 font-bold text-ink/60">{p.priceFrom}</p>
            <p className="font-display font-bold text-orange text-5xl">{p.price}</p>
            <p className="mt-4 font-semibold text-ink/80">{p.closing}</p>
            <Cta className="mt-5 w-full sm:w-auto" />
          </section>
        </div>
      </main>
      <Footer go={go} onClass={() => go("home")} />

      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-forest/10 p-3">
        <Cta className="w-full" />
      </div>
    </div>
  );
}
