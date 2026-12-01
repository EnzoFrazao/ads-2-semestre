import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

// Layout padrão: NavBar e rodapé aparecem em todas as páginas.
// O <Outlet /> marca onde a página da rota atual é renderizada.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-amber-50/60 via-slate-50 to-slate-50">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
        Entrega 5 · React Router e SPA · a página nunca recarrega ao navegar
      </footer>
    </div>
  )
}

export default Layout
