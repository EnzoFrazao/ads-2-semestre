import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'

// Card de Pokémon reutilizado na listagem, nos favoritos e nos destaques da Home.
function PokemonCard({ pokemon }) {
  const { ehFavorito, alternar } = useFavorites()
  const favorito = ehFavorito(pokemon.id)

  return (
    <div className="group relative animate-fade-up rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 dark:bg-slate-800/80 dark:ring-slate-700 dark:hover:shadow-indigo-500/10">
      <button
        onClick={() => alternar(pokemon)}
        aria-label={favorito ? `Remover ${pokemon.nome} dos favoritos` : `Favoritar ${pokemon.nome}`}
        aria-pressed={favorito}
        className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full transition active:scale-90 ${
          favorito
            ? 'bg-amber-100 text-amber-500 dark:bg-amber-500/20'
            : 'text-slate-300 hover:bg-slate-100 hover:text-amber-500 dark:text-slate-500 dark:hover:bg-slate-700'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill={favorito ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
        </svg>
      </button>
      <Link to={`/pokemon/${pokemon.nome}`} className="block rounded-2xl p-5 text-center">
        <img
          src={pokemon.imagem}
          alt={pokemon.nome}
          loading="lazy"
          className="mx-auto h-28 w-28 object-contain drop-shadow-md transition duration-300 group-hover:scale-110"
        />
        <p className="mt-2 text-xs font-bold text-slate-400">#{String(pokemon.id).padStart(3, '0')}</p>
        <h2 className="font-bold capitalize">{pokemon.nome}</h2>
      </Link>
    </div>
  )
}

export default PokemonCard
