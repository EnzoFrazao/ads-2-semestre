import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

// NavLink recebe uma função em className: `isActive` é true quando a URL bate com o link.
const base = 'block rounded-lg px-3.5 py-2 text-sm font-semibold transition'
const ativo = 'bg-amber-500 text-white shadow-sm shadow-amber-500/30'
const inativo = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'

function NavBar() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()

  const classeHome = ({ isActive }) => `${base} ${isActive ? ativo : inativo}`
  // A página de detalhes (/item/:id) também pertence à seção "Listagem".
  const classeListagem = ({ isActive }) =>
    `${base} ${isActive || pathname.startsWith('/item/') ? ativo : inativo}`

  const fechar = () => setAberto(false)

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-md" aria-label="Principal">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900" onClick={fechar}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-base" aria-hidden="true">
            ☕
          </span>
          Cantina
        </NavLink>

        <button
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {aberto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          <li><NavLink to="/" end className={classeHome}>Home</NavLink></li>
          <li><NavLink to="/itens" className={classeListagem}>Listagem</NavLink></li>
        </ul>
      </div>

      {aberto && (
        <ul className="animate-fade-up space-y-1 border-t border-slate-200 px-4 py-3 md:hidden">
          <li><NavLink to="/" end className={classeHome} onClick={fechar}>Home</NavLink></li>
          <li><NavLink to="/itens" className={classeListagem} onClick={fechar}>Listagem</NavLink></li>
        </ul>
      )}
    </nav>
  )
}

export default NavBar
