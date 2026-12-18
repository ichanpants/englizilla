import { useMemo } from "react";

export function Confetti({ n = 28 }) {
  const bits = useMemo(() => Array.from({ length: n }, (_, i) => ({
    l: Math.random() * 100, d: Math.random() * 0.5, c: ["#00B159", "#F97316", "#FFD23F", "#0B6B3A", "#7BE0A8"][i % 5], r: Math.random() * 360,
  })), [n]);
  return <div className="absolute inset-x-0 top-0 h-full overflow-hidden pointer-events-none" aria-hidden="true">{bits.map((b, i) => <span key={i} className="conf" style={{ left: `${b.l}%`, background: b.c, animationDelay: `${b.d}s`, transform: `rotate(${b.r}deg)` }} />)}</div>;
}
