import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BuscaForm from '../components/BuscaForm'
import Card from '../components/Card'
import Pokebola from '../components/Pokebola'
import PokemonCard from '../components/PokemonCard'
import { urlImagem } from '../services/api'

const destaques = [
  { titulo: 'Explore', icone: '🧭', texto: 'Listagem paginada de toda a Pokédex, com a página guardada na URL.' },
  { titulo: 'Detalhes', icone: '📊', texto: 'Tipos, medidas, habilidades e status base de cada Pokémon.' },
  { titulo: 'Favoritos', icone: '⭐', texto: 'Marque seus preferidos. Eles ficam salvos no seu navegador.' },
]

const populares = [
  [25, 'pikachu'],
  [6, 'charizard'],
  [150, 'mewtwo'],
  [94, 'gengar'],
  [143, 'snorlax'],
  [133, 'eevee'],
].map(([id, nome]) => ({ id, nome, imagem: urlImagem(id) }))

function Home() {
  useEffect(() => {
    document.title = 'Pokédex · Interfaces Dinâmicas e Reativas'
  }, [])

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-8 text-white shadow-xl shadow-indigo-600/20 sm:p-12">
        <Pokebola className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 animate-float text-white opacity-10 sm:h-80 sm:w-80" />
        <div className="relative">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">
            PROJETO FINAL · REACT
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Pokédex</h1>
          <p className="mt-3 max-w-xl text-indigo-100">
            Busque qualquer Pokémon por nome ou número e monte a sua lista de favoritos.
          </p>
          <BuscaForm className="mt-6 max-w-lg" inputClassName="border-transparent dark:border-transparent dark:bg-white dark:text-slate-900" variant="light" />
          <Link to="/pokemons" className="mt-4 inline-block text-sm font-medium text-white underline underline-offset-4">
            ou explore a listagem completa →
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Populares</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {populares.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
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
