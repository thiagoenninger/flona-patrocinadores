// Rótulo de capítulo no padrão do site de referência: "02 — O patrimônio".
export default function Kicker({ n, label, className = "" }) {
  return <span className={`kicker ${className}`}>{n} — {label}</span>;
}
