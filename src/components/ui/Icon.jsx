export function Icon({ n, className = "w-5 h-5", sw = 2.4 }) {
  const P = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    chevron: <path d="M6 9l6 6 6-6" />,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
    trophy: <><path d="M8 4h8v5a4 4 0 01-8 0V4z" /><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M9 20h6" /></>,
    flame: <path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" />,
    star: <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />,
    book: <><path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4V4z" /><path d="M20 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7V4z" /></>,
    chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
    out: <path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    x: <path d="M6 6l12 12M18 6L6 18" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    heart: <path d="M12 20s-7-4.6-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.4-7 10-7 10z" />,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></>,
    cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    chat: <path d="M4 5h16v11H9l-5 4V5z" />,
    calc: <><rect x="5" y="3" width="14" height="18" rx="2.5" /><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" /></>,
    abc: <path d="M3 18l4-12 4 12M4.5 14h5M14 6v12M14 6h3a3 3 0 010 6h-3M14 12h3.5a3 3 0 010 6H14" />,
    doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
    brief: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" /></>,
    gift: <><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M12 9v11M3 9h18M12 9c-3 0-4-4-1.5-4S12 9 12 9zM12 9c3 0 4-4 1.5-4S12 9 12 9z" /></>,
  };
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
}
