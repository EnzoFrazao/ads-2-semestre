import logo from '../../assets/logo.svg'

export default function Footer() {
  return (
    <footer className="relative border-t border-borda py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-xs text-muted sm:flex-row">
        <span className="flex items-center gap-3">
          <img src={logo} alt="" className="h-4 opacity-60" />© 2026 Enzo Frazão Vêncio
        </span>
        <span>
          feito com <span className="text-neon">React</span> + <span className="text-cyan">Tailwind</span>
        </span>
      </div>
    </footer>
  )
}
