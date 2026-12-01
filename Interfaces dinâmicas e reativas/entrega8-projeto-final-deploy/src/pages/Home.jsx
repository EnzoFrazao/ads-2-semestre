import { Link } from 'react-router-dom'
import BuscaForm from '../components/BuscaForm'
import Card from '../components/Card'

const destaques = [
  { titulo: 'Explore', texto: 'Listagem paginada de toda a Pokédex, com a página guardada na URL.' },
  { titulo: 'Detalhes', texto: 'Tipos, medidas, habilidades e status base de cada Pokémon.' },
  { titulo: 'Favoritos', texto: 'Marque seus preferidos. Eles ficam salvos no seu navegador.' },
]

function Home() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:p-12">
        <h1 className="text-3xl font-bold sm:text-4xl">Pokédex</h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Busque qualquer Pokémon por nome ou número e monte a sua lista de favoritos.
        </p>
        <BuscaForm className="mt-6 max-w-lg" />
        <Link to="/pokemons" className="mt-4 inline-block text-sm font-medium text-white underline">
          ou explore a listagem completa →
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {destaques.map((d) => (
          <Card key={d.titulo}>
            <h2 className="font-semibold">{d.titulo}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{d.texto}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}

export default Home
