import { ASSETS } from "../../assets";

export function Mascot3D({ className = "", alt = "Maskot Englizilla" }) {
  return <img src={ASSETS.MASCOT_3D} alt={alt} className={`object-contain ${className}`} draggable="false" />;
}
export function Logo2D({ className = "w-9 h-9" }) {
  return <img src={ASSETS.LOGO_2D} alt="" className={`object-contain ${className}`} draggable="false" />;
}
export function Brand({ onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 shrink-0 rounded-xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-forest" aria-label="Englizilla">
      <Logo2D className="w-8 h-9" />
      <img src={ASSETS.WORDMARK} alt="Englizilla" className="h-5 sm:h-6 w-auto" draggable="false" />
    </button>
  );
}
