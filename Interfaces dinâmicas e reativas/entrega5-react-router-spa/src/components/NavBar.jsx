import { useState } from 'react'
import { NavLink } from 'react-router-dom'

// NavLink recebe uma função em className: `isActive` é true quando a URL bate com o link.
const classeLink = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-200'
  }`

function NavBar() {
  const [aberto, setAberto] = useState(false)

  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <span className="text-lg font-bold text-indigo-700">☕ Cantina</span>

        <button
          className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          ☰
        </button>

        <ul className="hidden gap-1 md:flex">
          <li><NavLink to="/" end className={classeLink}>Home</NavLink></li>
          <li><NavLink to="/itens" className={classeLink}>Listagem</NavLink></li>
        </ul>
      </div>

      {aberto && (
        <ul className="space-y-1 border-t border-slate-200 px-4 py-3 md:hidden">
          <li><NavLink to="/" end className={classeLink} onClick={() => setAberto(false)}>Home</NavLink></li>
          <li><NavLink to="/itens" className={classeLink} onClick={() => setAberto(false)}>Listagem</NavLink></li>
        </ul>
      )}
    </nav>
  )
}

export default NavBar
