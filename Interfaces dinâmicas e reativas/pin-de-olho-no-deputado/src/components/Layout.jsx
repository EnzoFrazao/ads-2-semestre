import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAcompanhados } from '../contexts/acompanhados'

const estiloLink = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-white/15 text-white' : 'text-slate-300 hover:text-white'}`

export default function Layout() {
  const { acompanhados } = useAcompanhados()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-tinta text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight">
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="h-8 w-8" />
            <span>De olho no deputado</span>
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-1">
            <NavLink to="/" end className={estiloLink}>
              Deputados
            </NavLink>
            <NavLink to="/acompanhando" className={estiloLink}>
              Acompanhando
              <span className="ml-1.5 rounded-full bg-emerald-500 px-1.5 py-0.5 text-xs text-white">{acompanhados.length}</span>
            </NavLink>
            <NavLink to="/sobre" className={estiloLink}>
              Sobre
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-slate-500">
          Dados: API de Dados Abertos da Câmara dos Deputados. Projeto de estudo, sem ligação com a Câmara.
        </p>
      </footer>
    </div>
  )
}
