import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <div className="py-12 text-center">
      <p className="text-5xl font-extrabold text-tinta">404</p>
      <h1 className="mt-2 text-xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block rounded-lg bg-tinta px-4 py-2 font-semibold text-white">
        Voltar para os deputados
      </Link>
    </div>
  )
}
