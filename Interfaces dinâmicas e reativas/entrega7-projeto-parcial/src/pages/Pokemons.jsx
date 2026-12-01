import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import { listarPokemons } from '../services/api'

function Pokemons() {
  const [pokemons, setPokemons] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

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
    <section>
      <h1 className="mb-6 text-2xl font-bold">Pokémons</h1>

      {carregando && <p role="status" className="text-slate-500">Carregando...</p>}

      {erro && (
        <Card className="text-center">
          <p role="alert" className="text-red-600">{erro}</p>
          <Button className="mt-3" onClick={tentarNovamente}>Tentar novamente</Button>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {pokemons.map((p) => (
          <Card key={p.id} className="text-center">
            <img src={p.imagem} alt={p.nome} loading="lazy" className="mx-auto h-28 w-28 object-contain" />
            <p className="text-xs text-slate-400">#{String(p.id).padStart(3, '0')}</p>
            <h2 className="font-semibold capitalize">{p.nome}</h2>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Pokemons
