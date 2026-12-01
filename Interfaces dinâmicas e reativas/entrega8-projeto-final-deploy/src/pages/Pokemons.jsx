import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BuscaForm from '../components/BuscaForm'
import Button from '../components/Button'
import { Erro, GradeEsqueleto, NaoEncontrado } from '../components/Estados'
import PokemonCard from '../components/PokemonCard'
import { listarPokemons } from '../services/api'

const POR_PAGINA = 20

function Pokemons() {
  // A página atual mora na URL (?pagina=3): dá para compartilhar o link e o botão voltar funciona.
  const [params, setParams] = useSearchParams()
  const pagina = Math.max(1, Number(params.get('pagina')) || 1)

  const [dados, setDados] = useState(null) // { total, itens, pagina }
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    document.title = `Pokémons · página ${pagina}`
    const controller = new AbortController()

    listarPokemons({ limite: POR_PAGINA, deslocamento: (pagina - 1) * POR_PAGINA, signal: controller.signal })
      .then((resultado) => {
        setDados({ ...resultado, pagina })
        setErro('')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setErro(e.message)
      })

    return () => controller.abort()
  }, [pagina, tentativa])

  // Carregando = ainda não chegou a página pedida (e não houve erro).
  const carregando = !erro && (dados === null || dados.pagina !== pagina)
  const totalPaginas = dados ? Math.ceil(dados.total / POR_PAGINA) : 1

  function irPara(nova) {
    setParams(nova === 1 ? {} : { pagina: String(nova) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function tentarNovamente() {
    setErro('')
    setTentativa(tentativa + 1)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Pokémons</h1>
          {dados && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{dados.total.toLocaleString('pt-BR')} espécies na Pokédex</p>
          )}
        </div>
        <BuscaForm className="sm:w-96" />
      </div>

      {carregando && <GradeEsqueleto quantidade={POR_PAGINA} />}
      {erro && <Erro mensagem={erro} onTentarNovamente={tentarNovamente} />}

      {!carregando && dados && dados.itens.length === 0 && (
        <NaoEncontrado
          titulo="Página fora do intervalo"
          mensagem={`A Pokédex tem ${totalPaginas} páginas. Volte ao começo da listagem.`}
          destino="/pokemons"
          rotulo="Ir para a página 1"
        />
      )}

      {!carregando && dados && dados.itens.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {dados.itens.map((p) => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </div>

          <nav className="flex items-center justify-between" aria-label="Paginação">
            <Button variant="secondary" disabled={pagina <= 1} onClick={() => irPara(pagina - 1)}>
              ← Anterior
            </Button>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Página {pagina} de {totalPaginas}
            </span>
            <Button variant="secondary" disabled={pagina >= totalPaginas} onClick={() => irPara(pagina + 1)}>
              Próxima →
            </Button>
          </nav>
        </>
      )}
    </section>
  )
}

export default Pokemons
