import { estiloTipo, traduzirStat } from '../lib/tipos'

function PokemonCard({ pokemon }) {
  // O primeiro tipo define as cores do card.
  const principal = estiloTipo(pokemon.tipos[0])

  return (
    <article className="mx-auto max-w-sm animate-fade-up overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-200">
      <div className={`relative bg-gradient-to-b p-6 ${principal.fundo}`}>
        <p className="absolute left-5 top-4 text-sm font-bold text-slate-900/40">
          #{String(pokemon.id).padStart(3, '0')}
        </p>
        <img
          src={pokemon.imagem}
          alt={pokemon.nome}
          className="mx-auto h-52 w-52 animate-float object-contain drop-shadow-xl"
        />
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h2 className="text-3xl font-extrabold capitalize tracking-tight text-slate-900">{pokemon.nome}</h2>
          <div className="mt-2 flex gap-2">
            {pokemon.tipos.map((tipo) => (
              <span key={tipo} className={`rounded-full px-3 py-1 text-xs font-bold ${estiloTipo(tipo).selo}`}>
                {estiloTipo(tipo).nome}
              </span>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
            <dt className="text-slate-500">Altura</dt>
            <dd className="text-lg font-bold text-slate-900">{pokemon.altura.toLocaleString('pt-BR')} m</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
            <dt className="text-slate-500">Peso</dt>
            <dd className="text-lg font-bold text-slate-900">{pokemon.peso.toLocaleString('pt-BR')} kg</dd>
          </div>
        </dl>

        <ul className="space-y-2">
          {pokemon.stats.map((s) => (
            <li key={s.nome} className="flex items-center gap-3 text-xs">
              <span className="w-24 text-slate-500">{traduzirStat(s.nome)}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${principal.barra}`}
                  style={{ width: `${Math.min(s.valor, 150) / 1.5}%` }}
                />
              </div>
              <span className="w-8 text-right font-bold text-slate-800">{s.valor}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default PokemonCard
