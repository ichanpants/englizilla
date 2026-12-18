export function Toasts({ items }) {
  return (
    <div className="fixed z-50 left-0 right-0 bottom-24 md:bottom-6 flex flex-col items-center gap-2 pointer-events-none px-4" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} style={{ animation: "toastin .35s cubic-bezier(.3,1.5,.5,1)" }} className={`font-display font-semibold px-5 py-3 rounded-2xl text-white shadow-[0_4px_0_0_rgba(0,0,0,.18)] ${t.tone === "o" ? "bg-orange" : t.tone === "d" ? "bg-forest" : "bg-brand"}`}>{t.msg}</div>
      ))}
    </div>
  );
}
