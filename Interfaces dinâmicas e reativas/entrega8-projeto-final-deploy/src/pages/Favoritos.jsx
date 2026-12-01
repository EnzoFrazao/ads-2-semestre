import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import PokemonCard from '../components/PokemonCard'
import { useFavorites } from '../hooks/useFavorites'

function Favoritos() {
  const { favoritos } = useFavorites()

  useEffect(() => {
    document.title = 'Favoritos · Pokédex'
  }, [])

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Favoritos</h1>
        {favoritos.length > 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {favoritos.length} {favoritos.length === 1 ? 'Pokémon salvo' : 'Pokémons salvos'} neste navegador
          </p>
        )}
      </div>

      {favoritos.length === 0 ? (
        <Card className="mx-auto max-w-md animate-fade-up py-10 text-center">
          <p className="text-5xl text-amber-400" aria-hidden="true">☆</p>
          <h2 className="mt-3 text-lg font-bold">Nada por aqui ainda</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Você ainda não favoritou nenhum Pokémon.</p>
          <Link
            to="/pokemons"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
          >
            Explorar a listagem
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {favoritos.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favoritos
