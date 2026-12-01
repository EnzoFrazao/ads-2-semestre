import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', rotulo: 'Home', end: true },
  { to: '/pokemons', rotulo: 'Pokémons' },
  { to: '/favoritos', rotulo: 'Favoritos' },
  { to: '/sobre', rotulo: 'Sobre' },
]

const classeLink = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-700'
  }`

function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">◓ Pokédex</span>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={classeLink}>
              {l.rotulo}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>

        <button
          className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          ☰
        </button>
      </div>

      {aberto && (
        <nav className="space-y-1 border-t border-slate-200 px-4 py-3 md:hidden dark:border-slate-700" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={classeLink} onClick={() => setAberto(false)}>
              {l.rotulo}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      )}
    </header>
  )
}

export default Header
