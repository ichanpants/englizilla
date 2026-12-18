export function Ring({ pct, size = 120, stroke = 14, label, sub, tone = "#00B159" }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#E3EFE7" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={tone} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} style={{ transition: "stroke-dashoffset .9s cubic-bezier(.3,1.1,.5,1)" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-forest" style={{ fontSize: size * 0.26 }}>{label}</span>
        {sub && <span className="text-xs font-bold text-forest/60 -mt-1">{sub}</span>}
      </div>
    </div>
  );
}
