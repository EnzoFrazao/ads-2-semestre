import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="py-10 text-center">
      <h1 className="text-3xl font-bold text-slate-900">404</h1>
      <p className="mt-2 text-slate-500">Esta página não existe.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-600 underline">Voltar para a Home</Link>
    </section>
  )
}

export default NaoEncontrada
