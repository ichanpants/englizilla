import { useL } from "../i18n";
import { GALLERY } from "../data/gallery";

// Kolase foto di hero: dua baris bergeser pelan ke arah berlawanan. Tinggi baris tetap, lebar
// mengikuti rasio foto, jadi wajah dan suasana kelas tidak terpotong. Hover/fokus menjeda gerakan.
const ROWS = [GALLERY.slice(0, 4), GALLERY.slice(4)];

function Row({ items, reverse, seconds, L }) {
  const base = import.meta.env.BASE_URL;
  const list = [...items, ...items, ...items, ...items]; // dua paruh identik, geser -50% = loop mulus
  return (
    <div className="marquee">
      <ul className="marquee-track" style={{ "--d": `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {list.map((g, i) => {
          const dup = i >= items.length;
          return (
            <li key={i} className="shrink-0 mr-3" aria-hidden={dup || undefined}>
              <img
                src={`${base}gallery/${g.f}`} alt={dup ? "" : g.alt[L]} width={g.w} height={g.h}
                decoding="async" draggable="false"
                className="block h-36 sm:h-44 md:h-56 lg:h-64 w-auto rounded-3xl border-2 border-[#D3E8DA] shadow-[0_5px_0_0_#D3E8DA] bg-white"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PhotoCollage() {
  const { lang } = useL();
  const L = lang === "en" ? 1 : 0;
  return (
    <div className="flex flex-col gap-3" role="group" aria-label="Galeri / Gallery">
      <Row items={ROWS[0]} seconds={50} L={L} />
      <Row items={ROWS[1]} seconds={60} reverse L={L} />
    </div>
  );
}
