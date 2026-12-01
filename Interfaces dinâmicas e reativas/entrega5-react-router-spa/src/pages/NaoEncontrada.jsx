import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="py-16 text-center">
      <p className="text-7xl font-extrabold tracking-tight text-slate-200">404</p>
      <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Esta página não existe</h1>
      <p className="mt-2 text-slate-500">Confira o endereço ou volte para o começo.</p>
      <Link to="/" className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700">
        Voltar para a Home
      </Link>
    </section>
  )
}

export default NaoEncontrada
