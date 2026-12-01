import { Link } from 'react-router-dom'
import Button from './Button'
import Card from './Card'

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-slate-500">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      <p>{texto}</p>
    </div>
  )
}

export function Erro({ mensagem, onTentarNovamente }) {
  return (
    <Card className="mx-auto max-w-md text-center">
      <p className="text-3xl">⚠️</p>
      <p role="alert" className="mt-2 text-red-600 dark:text-red-400">{mensagem}</p>
      <Button className="mt-4" onClick={onTentarNovamente}>Tentar novamente</Button>
    </Card>
  )
}

export function NaoEncontrado({ mensagem }) {
  return (
    <Card className="mx-auto max-w-md text-center">
      <p className="text-4xl">🔍</p>
      <h2 className="mt-2 font-semibold">Pokémon não encontrado</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mensagem}</p>
      <Link
        to="/pokemons"
        className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Ver a listagem
      </Link>
    </Card>
  )
}
