import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import Pokebola from './Pokebola'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', rotulo: 'Home', end: true },
  { to: '/pokemons', rotulo: 'Pokémons' },
  { to: '/favoritos', rotulo: 'Favoritos', contador: true },
  { to: '/sobre', rotulo: 'Sobre' },
]

const classeLink = ({ isActive }) =>
  `flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
    isActive
      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
      : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-700/70'
  }`

function Header() {
  const [aberto, setAberto] = useState(false)
  const { favoritos } = useFavorites()

  const itens = (aoClicar) =>
    links.map((l) => (
      <NavLink key={l.to} to={l.to} end={l.end} className={classeLink} onClick={aoClicar}>
        {l.rotulo}
        {l.contador && favoritos.length > 0 && (
          <span className="rounded-full bg-amber-400 px-1.5 text-xs font-bold text-amber-950">{favoritos.length}</span>
        )}
      </NavLink>
    ))

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight" onClick={() => setAberto(false)}>
          <Pokebola className="h-7 w-7 text-slate-900 dark:text-slate-100" />
          Pokédex
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {itens()}
          <span className="ml-1">
            <ThemeToggle />
          </span>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-700/70"
            onClick={() => setAberto(!aberto)}
            aria-label="Abrir menu"
            aria-expanded={aberto}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {aberto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav className="animate-fade-up space-y-1 border-t border-slate-200 px-4 py-3 md:hidden dark:border-slate-800" aria-label="Mobile">
          {itens(() => setAberto(false))}
        </nav>
      )}
    </header>
  )
}

export default Header
