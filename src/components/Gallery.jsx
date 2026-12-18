import { useL } from "../i18n";
import { GALLERY } from "../data/gallery";

// Dua baris foto yang bergeser pelan ke arah berlawanan. Tinggi baris tetap, lebar mengikuti
// rasio foto, jadi wajah dan suasana kelas tidak terpotong. Hover/fokus menjeda gerakan.
const ROWS = [GALLERY.slice(0, 4), GALLERY.slice(4)];

function Row({ items, reverse, seconds, L }) {
  const base = import.meta.env.BASE_URL;
  const list = [...items, ...items, ...items, ...items]; // dua paruh identik, geser -50% = loop mulus; cukup lebar untuk layar besar
  return (
    <div className="marquee">
      <ul className="marquee-track" style={{ "--d": `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {list.map((g, i) => {
          const dup = i >= items.length;
          return (
            <li key={i} className="shrink-0 mr-3 sm:mr-4" aria-hidden={dup || undefined}>
              <img
                src={`${base}gallery/${g.f}`} alt={dup ? "" : g.alt[L]} width={g.w} height={g.h}
                decoding="async" draggable="false"
                className="block h-44 sm:h-60 w-auto rounded-3xl border-2 border-[#D3E8DA] shadow-[0_5px_0_0_#D3E8DA] bg-white"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Gallery() {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  return (
    <section className="py-12 overflow-hidden" id="galeri">
      <div className="max-w-5xl mx-auto px-4">
        <p className="font-display font-semibold text-orange">{t("Galeri")}</p>
        <h2 className="font-display font-bold text-forest text-3xl sm:text-4xl">{t("Suasana kelas kami")}</h2>
        <p className="mt-2 font-semibold text-ink/70 max-w-xl">{t("Ruang belajar yang hangat, tutor yang dekat dengan murid, dan banyak tawa.")}</p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:gap-4">
        <Row items={ROWS[0]} seconds={55} L={L} />
        <Row items={ROWS[1]} seconds={65} reverse L={L} />
      </div>
    </section>
  );
}
