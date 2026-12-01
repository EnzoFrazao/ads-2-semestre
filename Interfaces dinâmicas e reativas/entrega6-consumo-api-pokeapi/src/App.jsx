import { useEffect, useRef, useState } from 'react'
import PokemonCard from './components/PokemonCard'
import { Carregando, Erro, NaoEncontrado } from './components/Status'
import { NaoEncontradoError, buscarPokemon } from './services/pokeapi'

const INICIAL = 'pikachu'

function App() {
  const [termo, setTermo] = useState('') // o que está digitado no input
  const [consulta, setConsulta] = useState(INICIAL) // o que foi efetivamente buscado
  // status: 'carregando' | 'sucesso' | 'erro' | 'vazio'
  const [status, setStatus] = useState('carregando')
  const [pokemon, setPokemon] = useState(null)
  const [mensagemErro, setMensagemErro] = useState('')
  const [tentativa, setTentativa] = useState(0)
  const campoRef = useRef(null)

  // Parte 1: função assíncrona (async/await) chamada dentro de um useEffect.
  // O efeito roda de novo sempre que `consulta` (ou `tentativa`) mudar.
  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      setStatus('carregando')
      try {
        const dados = await buscarPokemon(consulta, { signal: controller.signal })
        setPokemon(dados)
        setStatus('sucesso')
      } catch (erro) {
        if (erro.name === 'AbortError') return // busca antiga cancelada: ignora
        if (erro instanceof NaoEncontradoError) {
          setStatus('vazio')
        } else {
          setMensagemErro(
            erro instanceof TypeError ? 'Falha de conexão. Verifique sua internet.' : erro.message,
          )
          setStatus('erro')
        }
      }
    }

    carregar()
    // Cleanup: cancela a requisição anterior se o usuário buscar outra coisa antes de terminar,
    // evitando que uma resposta atrasada sobrescreva a mais nova.
    return () => controller.abort()
  }, [consulta, tentativa])

  function handleSubmit(evento) {
    evento.preventDefault()
    if (termo.trim() === '') return
    setConsulta(termo.trim())
  }

  function limpar() {
    setTermo('')
    setConsulta(INICIAL)
    campoRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <main className="mx-auto max-w-2xl space-y-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Pokédex</h1>
          <p className="text-slate-500">Busque por nome ou número. Dados da PokéAPI.</p>
        </header>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={campoRef}
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="ex.: charizard ou 6"
            aria-label="Nome ou número do Pokémon"
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
          <button type="submit" className="rounded-lg bg-indigo-600 px-5 font-medium text-white hover:bg-indigo-700">
            Buscar
          </button>
        </form>

        {status === 'carregando' && <Carregando />}
        {status === 'erro' && <Erro mensagem={mensagemErro} onTentarNovamente={() => setTentativa(tentativa + 1)} />}
        {status === 'vazio' && <NaoEncontrado termo={consulta} onLimpar={limpar} />}
        {status === 'sucesso' && <PokemonCard pokemon={pokemon} />}
      </main>
    </div>
  )
}

export default App
