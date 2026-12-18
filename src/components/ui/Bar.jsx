export function Bar({ value, tone }) {
  return <div className={`bar ${tone === "o" ? "o" : ""}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${Math.max(value, value > 0 ? 6 : 0)}%` }} /></div>;
}
