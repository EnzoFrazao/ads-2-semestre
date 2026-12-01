import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Pokebola from '../components/Pokebola'

function NaoEncontrada() {
  useEffect(() => {
    document.title = '404 · Pokédex'
  }, [])

  return (
    <section className="animate-fade-up py-12 text-center">
      <Pokebola className="mx-auto h-20 w-20 animate-float text-slate-700 dark:text-slate-300" />
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">404</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">Esta página não existe.</p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
      >
        Voltar para a Home
      </Link>
    </section>
  )
}

export default NaoEncontrada
