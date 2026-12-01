// Ilustração decorativa (SVG inline). `currentColor` na borda deixa o tema controlar a cor.
function Pokebola({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="currentColor" strokeWidth="6" />
      <path d="M4 50a46 46 0 0 1 92 0z" fill="#ef4444" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <path d="M4 50h92" stroke="currentColor" strokeWidth="6" />
      <circle cx="50" cy="50" r="14" fill="#fff" stroke="currentColor" strokeWidth="6" />
      <circle cx="50" cy="50" r="5" fill="currentColor" />
    </svg>
  )
}

export default Pokebola
