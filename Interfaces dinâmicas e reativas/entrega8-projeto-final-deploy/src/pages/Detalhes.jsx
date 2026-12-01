import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card'
import { Carregando, Erro, NaoEncontrado } from '../components/Estados'
import { useFavorites } from '../hooks/useFavorites'
import { estiloTipo, traduzirStat } from '../lib/tipos'
import { NaoEncontradoError, buscarPokemon } from '../services/api'

function Detalhes() {
  const { nome } = useParams()
  const { ehFavorito, alternar } = useFavorites()
  const [pokemon, setPokemon] = useState(null)
  const [resultado, setResultado] = useState({ chave: null, tipo: '', mensagem: '' }) // erro/vazio
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    buscarPokemon(nome, { signal: controller.signal })
      .then((dados) => {
        setPokemon(dados)
        setResultado({ chave: nome, tipo: 'ok', mensagem: '' })
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setResultado({ chave: nome, tipo: e instanceof NaoEncontradoError ? 'vazio' : 'erro', mensagem: e.message })
      })

    return () => controller.abort()
  }, [nome, tentativa])

  useEffect(() => {
    document.title = pokemon && resultado.tipo === 'ok' ? `${pokemon.nome} · Pokédex` : 'Pokédex'
  }, [pokemon, resultado.tipo])

  // Enquanto o resultado guardado não for o do Pokémon pedido na URL, estamos carregando.
  if (resultado.chave !== nome) return <Carregando texto={`Buscando ${nome}...`} />
  if (resultado.tipo === 'vazio') return <NaoEncontrado mensagem={resultado.mensagem} />
  if (resultado.tipo === 'erro') {
    return (
      <Erro
        mensagem={resultado.mensagem}
        onTentarNovamente={() => {
          setResultado({ chave: null, tipo: '', mensagem: '' })
          setTentativa(tentativa + 1)
        }}
      />
    )
  }

  const favorito = ehFavorito(pokemon.id)
  const principal = estiloTipo(pokemon.tipos[0])

  return (
    <article className="mx-auto max-w-xl animate-fade-up space-y-4">
      <Link to="/pokemons" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
        ← Voltar para a listagem
      </Link>

      <Card className="space-y-6 p-0">
        <div className={`rounded-t-2xl bg-gradient-to-b ${principal.fundo} px-6 pb-2 pt-6`}>
          <img src={pokemon.imagem} alt={pokemon.nome} className="mx-auto h-56 w-56 animate-float object-contain drop-shadow-xl" />
        </div>

        <div className="space-y-6 px-6 pb-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-slate-400">#{String(pokemon.id).padStart(3, '0')}</p>
              <h1 className="text-3xl font-extrabold capitalize tracking-tight">{pokemon.nome}</h1>
              <div className="mt-2 flex flex-wrap gap-2">
                {pokemon.tipos.map((tipo) => (
                  <span key={tipo} className={`rounded-full px-3 py-0.5 text-xs font-bold ${estiloTipo(tipo).selo}`}>
                    {estiloTipo(tipo).nome}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => alternar(pokemon)}
              aria-pressed={favorito}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition active:scale-95 ${
                favorito
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600'
              }`}
            >
              <span aria-hidden="true">{favorito ? '★' : '☆'}</span>
              {favorito ? 'Favorito' : 'Favoritar'}
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-700/50">
              <dt className="text-slate-500 dark:text-slate-400">Altura</dt>
              <dd className="text-lg font-bold">{pokemon.altura.toLocaleString('pt-BR')} m</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-700/50">
              <dt className="text-slate-500 dark:text-slate-400">Peso</dt>
              <dd className="text-lg font-bold">{pokemon.peso.toLocaleString('pt-BR')} kg</dd>
            </div>
            <div className="col-span-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-700/50">
              <dt className="text-slate-500 dark:text-slate-400">Habilidades</dt>
              <dd className="font-bold capitalize">{pokemon.habilidades.join(', ')}</dd>
            </div>
          </dl>

          <div>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Status base</h2>
            <ul className="space-y-2">
              {pokemon.stats.map((s) => (
                <li key={s.nome} className="flex items-center gap-3 text-xs">
                  <span className="w-24 text-slate-500 dark:text-slate-400">{traduzirStat(s.nome.replace(' ', '-'))}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className={`h-2 rounded-full ${principal.barra}`}
                      style={{ width: `${Math.min(s.valor, 150) / 1.5}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-bold">{s.valor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </article>
  )
}

export default Detalhes
