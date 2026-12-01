import { useCallback, useEffect, useRef, useState } from 'react'
import PokemonCard from './components/PokemonCard'
import { Carregando, Erro, NaoEncontrado } from './components/Status'
import { NaoEncontradoError, buscarPokemon } from './services/pokeapi'

const INICIAL = 'pikachu'
const SUGESTOES = ['pikachu', 'charizard', 'mewtwo', 'eevee', 'snorlax', 'gengar']

function App() {
  const [termo, setTermo] = useState('') // o que está digitado no input
  const [consulta, setConsulta] = useState(INICIAL) // o que foi efetivamente buscado
  // status: 'carregando' | 'sucesso' | 'erro' | 'vazio'
  const [status, setStatus] = useState('carregando')
  const [pokemon, setPokemon] = useState(null)
  const [mensagemErro, setMensagemErro] = useState('')
  const campoRef = useRef(null)
  const controllerRef = useRef(null)

  // Função assíncrona (async/await) que faz a requisição e devolve o resultado já classificado:
  // sucesso, vazio (404) ou erro (rede ou HTTP). Não mexe em estado: quem chama aplica o resultado.
  const consultar = useCallback(async (alvo, signal) => {
    try {
      const pokemon = await buscarPokemon(alvo, { signal })
      return { status: 'sucesso', pokemon }
    } catch (erro) {
      if (erro.name === 'AbortError') return null // busca antiga cancelada: ignora
      if (erro instanceof NaoEncontradoError) return { status: 'vazio' }
      const mensagem = erro instanceof TypeError ? 'Falha de conexão. Verifique sua internet.' : erro.message
      return { status: 'erro', mensagem }
    }
  }, [])

  function aplicar(resultado) {
    if (resultado === null) return
    if (resultado.status === 'sucesso') setPokemon(resultado.pokemon)
    if (resultado.status === 'erro') setMensagemErro(resultado.mensagem)
    setStatus(resultado.status)
  }

  // Usada pelos eventos (submit, sugestões, "tentar novamente"). O AbortController cancela a busca
  // anterior se o usuário pesquisar outra coisa antes de ela terminar, evitando que uma resposta
  // atrasada sobrescreva a mais nova.
  function carregar(alvo) {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setConsulta(alvo)
    setStatus('carregando')
    consultar(alvo, controller.signal).then(aplicar)
  }

  // Parte 1: a função assíncrona é chamada dentro de um useEffect para carregar o Pokémon inicial.
  // O estado já nasce como "carregando", então o efeito só dispara a requisição (uma vez, na
  // montagem) e o cleanup cancela a requisição se o componente sair da tela.
  useEffect(() => {
    const controller = new AbortController()
    controllerRef.current = controller
    consultar(INICIAL, controller.signal).then((resultado) => {
      if (resultado === null) return
      if (resultado.status === 'sucesso') setPokemon(resultado.pokemon)
      setStatus(resultado.status)
      if (resultado.status === 'erro') setMensagemErro(resultado.mensagem)
    })
    return () => controller.abort()
  }, [consultar])

  // Busca acionada por um botão: a chamada acontece na função do evento de submit, não no useEffect.
  function handleSubmit(evento) {
    evento.preventDefault()
    if (termo.trim() === '') return
    carregar(termo.trim())
  }

  function limpar() {
    setTermo('')
    carregar(INICIAL)
    campoRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-slate-50 to-slate-50">
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-600 px-4 pb-24 pt-12 text-center text-white">
        <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-24 -right-10 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
        <div className="relative">
          <img src="/favicon.svg" alt="" className="mx-auto mb-3 h-12 w-12 drop-shadow-lg" />
          <h1 className="text-4xl font-extrabold tracking-tight">Pokédex</h1>
          <p className="mt-1 text-indigo-100">Busque por nome ou número. Dados da PokéAPI.</p>
        </div>
      </header>

      <main className="relative mx-auto -mt-14 max-w-2xl space-y-8 px-4 pb-16">
        <div className="space-y-3 rounded-2xl bg-white p-4 shadow-xl shadow-indigo-900/10 ring-1 ring-slate-200">
          <form onSubmit={handleSubmit} className="flex gap-2" role="search">
            <input
              ref={campoRef}
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="ex.: charizard ou 6"
              aria-label="Nome ou número do Pokémon"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
            >
              Buscar
            </button>
          </form>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Experimente:</span>
            {SUGESTOES.map((nome) => (
              <button
                key={nome}
                onClick={() => carregar(nome)}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                  consulta === nome ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {nome}
              </button>
            ))}
          </div>
        </div>

        {status === 'carregando' && <Carregando />}
        {status === 'erro' && <Erro mensagem={mensagemErro} onTentarNovamente={() => carregar(consulta)} />}
        {status === 'vazio' && <NaoEncontrado termo={consulta} onLimpar={limpar} />}
        {status === 'sucesso' && <PokemonCard pokemon={pokemon} />}
      </main>
    </div>
  )
}

export default App
