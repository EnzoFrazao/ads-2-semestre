import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import Card from './Card'

// Card de Pokémon reutilizado na listagem e nos favoritos.
function PokemonCard({ pokemon }) {
  const { ehFavorito, alternar } = useFavorites()
  const favorito = ehFavorito(pokemon.id)

  return (
    <Card className="relative text-center transition hover:-translate-y-0.5 hover:shadow-md">
      <button
        onClick={() => alternar(pokemon)}
        aria-label={favorito ? `Remover ${pokemon.nome} dos favoritos` : `Favoritar ${pokemon.nome}`}
        aria-pressed={favorito}
        className="absolute right-2 top-2 rounded-full p-1.5 text-xl leading-none hover:bg-slate-100 dark:hover:bg-slate-700"
      >
        {favorito ? '★' : '☆'}
      </button>
      <Link to={`/pokemon/${pokemon.nome}`} className="block">
        <img src={pokemon.imagem} alt={pokemon.nome} loading="lazy" className="mx-auto h-28 w-28 object-contain" />
        <p className="text-xs text-slate-400">#{String(pokemon.id).padStart(3, '0')}</p>
        <h2 className="font-semibold capitalize">{pokemon.nome}</h2>
      </Link>
    </Card>
  )
}

export default PokemonCard
