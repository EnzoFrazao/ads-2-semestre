import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Pokebola from '../components/Pokebola'

const destaques = [
  { titulo: 'Rotas', icone: '🧭', texto: 'React Router com Layout compartilhado (Header, Footer e Outlet).' },
  { titulo: 'API', icone: '🔌', texto: 'Camada de serviço isolada, consumindo a PokéAPI.' },
  { titulo: 'Tema', icone: '🌗', texto: 'Context API com modo claro/escuro salvo no localStorage.' },
]

function Home() {
  useEffect(() => {
    document.title = 'Pokédex · Projeto parcial'
  }, [])

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-8 text-white shadow-xl shadow-indigo-600/20 sm:p-12">
        <Pokebola className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 animate-float text-white opacity-10 sm:h-80 sm:w-80" />
        <div className="relative">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">
            PROJETO PARCIAL · REACT
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Pokédex</h1>
          <p className="mt-3 max-w-xl text-indigo-100">
            Esqueleto do projeto final: estrutura de pastas, rotas, Tailwind, tema e chamada de API funcionando.
          </p>
          <Link
            to="/pokemons"
            className="mt-6 inline-block rounded-xl bg-white px-5 py-2.5 font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 active:scale-95"
          >
            Explorar Pokémons →
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {destaques.map((d) => (
          <Card key={d.titulo}>
            <p className="text-2xl" aria-hidden="true">{d.icone}</p>
            <h2 className="mt-2 font-bold">{d.titulo}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{d.texto}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}

export default Home
