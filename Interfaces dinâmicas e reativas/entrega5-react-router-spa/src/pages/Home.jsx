import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:p-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Bem-vindo à Cantina</h1>
      <p className="mt-3 max-w-xl text-indigo-100">
        Uma SPA com React Router: navegue entre as páginas e repare que o navegador nunca recarrega.
      </p>
      <Link
        to="/itens"
        className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-semibold text-indigo-700 hover:bg-indigo-50"
      >
        Ver o cardápio →
      </Link>
    </section>
  )
}

export default Home
