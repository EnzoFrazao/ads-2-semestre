const coresTipo = {
  fire: 'bg-orange-100 text-orange-800',
  water: 'bg-sky-100 text-sky-800',
  grass: 'bg-green-100 text-green-800',
  electric: 'bg-yellow-100 text-yellow-800',
  psychic: 'bg-pink-100 text-pink-800',
  ice: 'bg-cyan-100 text-cyan-800',
  dragon: 'bg-indigo-100 text-indigo-800',
  ghost: 'bg-purple-100 text-purple-800',
  poison: 'bg-fuchsia-100 text-fuchsia-800',
  fairy: 'bg-rose-100 text-rose-800',
}

function PokemonCard({ pokemon }) {
  return (
    <article className="mx-auto max-w-sm overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
      <div className="bg-gradient-to-b from-indigo-50 to-white p-6">
        <img src={pokemon.imagem} alt={pokemon.nome} className="mx-auto h-48 w-48 object-contain" />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-sm text-slate-400">#{String(pokemon.id).padStart(3, '0')}</p>
          <h2 className="text-2xl font-bold capitalize text-slate-900">{pokemon.nome}</h2>
          <div className="mt-2 flex gap-2">
            {pokemon.tipos.map((tipo) => (
              <span
                key={tipo}
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${coresTipo[tipo] ?? 'bg-slate-100 text-slate-700'}`}
              >
                {tipo}
              </span>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-slate-500">Altura</dt>
            <dd className="font-semibold">{pokemon.altura} m</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-slate-500">Peso</dt>
            <dd className="font-semibold">{pokemon.peso} kg</dd>
          </div>
        </dl>

        <ul className="space-y-1.5">
          {pokemon.stats.map((s) => (
            <li key={s.nome} className="flex items-center gap-2 text-xs">
              <span className="w-28 capitalize text-slate-500">{s.nome.replace('-', ' ')}</span>
              <div className="h-2 flex-1 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${Math.min(s.valor, 150) / 1.5}%` }} />
              </div>
              <span className="w-8 text-right font-semibold">{s.valor}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default PokemonCard
