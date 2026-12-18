export function Btn({ tone = "green", size = "md", className = "", children, ...p }) {
  return <button className={`btn btn-${tone} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""} ${className}`} {...p}>{children}</button>;
}
