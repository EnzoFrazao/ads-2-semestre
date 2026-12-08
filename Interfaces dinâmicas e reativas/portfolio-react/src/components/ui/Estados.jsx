import Button from './Button.jsx'

export function Carregando({ quantidade = 6 }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando repositórios">
      {Array.from({ length: quantidade }, (_, i) => (
        <div key={i} className="h-36 animate-pulse rounded-sm border border-borda bg-card p-5">
          <div className="mb-3 h-4 w-1/2 rounded-sm bg-borda" />
          <div className="mb-2 h-3 w-full rounded-sm bg-borda" />
          <div className="h-3 w-3/4 rounded-sm bg-borda" />
        </div>
      ))}
    </div>
  )
}

export function Erro({ mensagem, onTentarDeNovo }) {
  return (
    <div role="alert" className="rounded-sm border border-red-500/40 bg-red-500/5 p-6 text-center">
      <p className="mb-4 font-mono text-sm text-red-400">{mensagem}</p>
      <Button variante="contorno" onClick={onTentarDeNovo}>
        tentar de novo ↻
      </Button>
    </div>
  )
}

export function Vazio({ mensagem }) {
  return <p className="rounded-sm border border-borda bg-card p-6 text-center font-mono text-sm text-fg-dim">{mensagem}</p>
}
