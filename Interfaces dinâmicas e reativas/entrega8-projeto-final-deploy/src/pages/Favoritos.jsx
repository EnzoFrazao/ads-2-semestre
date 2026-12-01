import { Link } from 'react-router-dom'
import Card from '../components/Card'
import PokemonCard from '../components/PokemonCard'
import { useFavorites } from '../hooks/useFavorites'

function Favoritos() {
  const { favoritos } = useFavorites()

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Favoritos</h1>

      {favoritos.length === 0 ? (
        <Card className="mx-auto max-w-md text-center">
          <p className="text-4xl">☆</p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Você ainda não favoritou nenhum Pokémon.</p>
          <Link to="/pokemons" className="mt-3 inline-block text-indigo-600 underline dark:text-indigo-400">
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
