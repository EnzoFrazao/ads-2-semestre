import { useEffect, useState } from 'react'
import { Erro, GradeEsqueleto } from '../components/Estados'
import { listarPokemons } from '../services/api'

function Pokemons() {
  const [pokemons, setPokemons] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    document.title = 'Pokémons · Pokédex'
  }, [])

  // Rota de API conectada: a página só pede os dados ao serviço e guarda o resultado no estado.
  useEffect(() => {
    const controller = new AbortController()

    listarPokemons({ limite: 20, signal: controller.signal })
      .then((dados) => setPokemons(dados.itens))
      .catch((e) => {
        if (e.name !== 'AbortError') setErro(e.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setCarregando(false)
      })

    return () => controller.abort()
  }, [tentativa])

  function tentarNovamente() {
    setErro('')
    setCarregando(true)
    setTentativa(tentativa + 1)
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Pokémons</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Os 20 primeiros da Pokédex, direto da PokéAPI</p>
      </div>

      {carregando && <GradeEsqueleto quantidade={20} />}
      {erro && <Erro mensagem={erro} onTentarNovamente={tentarNovamente} />}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {pokemons.map((p) => (
          <div
            key={p.id}
            className="group animate-fade-up rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 dark:bg-slate-800/80 dark:ring-slate-700"
          >
            <img
              src={p.imagem}
              alt={p.nome}
              loading="lazy"
              className="mx-auto h-28 w-28 object-contain drop-shadow-md transition duration-300 group-hover:scale-110"
            />
            <p className="mt-2 text-xs font-bold text-slate-400">#{String(p.id).padStart(3, '0')}</p>
            <h2 className="font-bold capitalize">{p.nome}</h2>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pokemons
