import { Link } from 'react-router-dom'
import Button from './Button'
import Card from './Card'

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-slate-500 dark:text-slate-400">
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-400" />
      <p>{texto}</p>
    </div>
  )
}

// Grade de "esqueletos" enquanto a listagem carrega: o layout não pula quando os dados chegam.
export function GradeEsqueleto({ quantidade = 20 }) {
  return (
    <div role="status" aria-label="Carregando Pokémons" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: quantidade }, (_, i) => (
        <div key={i} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-800/80 dark:ring-slate-700">
          <div className="mx-auto h-28 w-28 animate-pulse rounded-full bg-slate-100 dark:bg-slate-700" />
          <div className="mx-auto mt-4 h-3 w-10 animate-pulse rounded bg-slate-100 dark:bg-slate-700" />
          <div className="mx-auto mt-2 h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  )
}

export function Erro({ mensagem, onTentarNovamente }) {
  return (
    <Card className="mx-auto max-w-md animate-fade-up text-center">
      <p className="text-4xl" aria-hidden="true">⚠️</p>
      <p role="alert" className="mt-2 font-medium text-red-600 dark:text-red-400">{mensagem}</p>
      <Button className="mt-4" onClick={onTentarNovamente}>Tentar novamente</Button>
    </Card>
  )
}

export function NaoEncontrado({ titulo = 'Pokémon não encontrado', mensagem, destino = '/pokemons', rotulo = 'Ver a listagem' }) {
  return (
    <Card className="mx-auto max-w-md animate-fade-up py-8 text-center">
      <p className="text-5xl" aria-hidden="true">🔍</p>
      <h2 className="mt-3 text-lg font-bold">{titulo}</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mensagem}</p>
      <Link
        to={destino}
        className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
      >
        {rotulo}
      </Link>
    </Card>
  )
}
