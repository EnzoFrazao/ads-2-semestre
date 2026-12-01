import Button from './Button'
import Card from './Card'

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
