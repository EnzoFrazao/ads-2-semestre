import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card'
import { Carregando, Erro, NaoEncontrado } from '../components/Estados'
import { useFavorites } from '../hooks/useFavorites'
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

  return (
    <article className="mx-auto max-w-xl space-y-4">
      <Link to="/pokemons" className="text-sm text-indigo-600 underline dark:text-indigo-400">← Voltar para a listagem</Link>

      <Card className="space-y-5 p-6">
        <div className="rounded-xl bg-gradient-to-b from-indigo-50 to-transparent p-4 dark:from-slate-700">
          <img src={pokemon.imagem} alt={pokemon.nome} className="mx-auto h-52 w-52 object-contain" />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">#{String(pokemon.id).padStart(3, '0')}</p>
            <h1 className="text-3xl font-bold capitalize">{pokemon.nome}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              {pokemon.tipos.map((tipo) => (
                <span
                  key={tipo}
                  className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
                >
                  {tipo}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => alternar(pokemon)}
            aria-pressed={favorito}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              favorito
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-100'
            }`}
          >
            {favorito ? '★ Favorito' : '☆ Favoritar'}
          </button>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-700/50">
            <dt className="text-slate-500 dark:text-slate-400">Altura</dt>
            <dd className="font-semibold">{pokemon.altura} m</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-700/50">
            <dt className="text-slate-500 dark:text-slate-400">Peso</dt>
            <dd className="font-semibold">{pokemon.peso} kg</dd>
          </div>
          <div className="col-span-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-700/50">
            <dt className="text-slate-500 dark:text-slate-400">Habilidades</dt>
            <dd className="font-semibold capitalize">{pokemon.habilidades.join(', ')}</dd>
          </div>
        </dl>

        <ul className="space-y-1.5">
          {pokemon.stats.map((s) => (
            <li key={s.nome} className="flex items-center gap-2 text-xs">
              <span className="w-28 capitalize text-slate-500 dark:text-slate-400">{s.nome}</span>
              <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-700">
                <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${Math.min(s.valor, 150) / 1.5}%` }} />
              </div>
              <span className="w-8 text-right font-semibold">{s.valor}</span>
            </li>
          ))}
        </ul>
      </Card>
    </article>
  )
}

export default Detalhes
