import { Link } from 'react-router-dom'
import Card from '../components/Card'

const destaques = [
  { titulo: 'Rotas', texto: 'React Router com Layout compartilhado (Header, Footer e Outlet).' },
  { titulo: 'API', texto: 'Camada de serviço isolada, consumindo a PokéAPI.' },
  { titulo: 'Tema', texto: 'Context API com modo claro/escuro salvo no localStorage.' },
]

function Home() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:p-12">
        <h1 className="text-3xl font-bold sm:text-4xl">Pokédex</h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Esqueleto do projeto final: estrutura de pastas, rotas, Tailwind, tema e chamada de API funcionando.
        </p>
        <Link
          to="/pokemons"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Explorar Pokémons →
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
