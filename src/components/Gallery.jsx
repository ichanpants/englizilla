import { useL } from "../i18n";
import { GALLERY } from "../data/gallery";

// Tata letak masonry dua/tiga kolom: foto tidak dipotong, jadi wajah dan suasana kelas utuh.
const TILT = ["", "md:-rotate-[0.6deg]", "md:rotate-[0.5deg]"];

export function Gallery() {
  const { t, lang } = useL();
  const L = lang === "en" ? 1 : 0;
  return (
    <section className="max-w-5xl mx-auto px-4 py-12" id="galeri">
      <p className="font-display font-semibold text-orange">{t("Galeri")}</p>
      <h2 className="font-display font-bold text-forest text-3xl sm:text-4xl">{t("Suasana kelas kami")}</h2>
      <p className="mt-2 font-semibold text-ink/70 max-w-xl">{t("Ruang belajar yang hangat, tutor yang dekat dengan murid, dan banyak tawa.")}</p>
      <ul className="mt-8 columns-2 md:columns-3 gap-3 sm:gap-5 [&>li]:mb-3 sm:[&>li]:mb-5">
        {GALLERY.map((g, i) => (
          <li key={g.f} className={`break-inside-avoid ${TILT[i % 3]}`}>
            <figure className="card overflow-hidden p-0">
              <img src={`${import.meta.env.BASE_URL}gallery/${g.f}`} alt={g.alt[L]} width={g.w} height={g.h} loading="lazy" decoding="async" className="block w-full h-auto" draggable="false" />
              <figcaption className="px-3.5 py-2.5 font-display font-semibold text-forest text-[15px] leading-snug">{g.cap[L]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
