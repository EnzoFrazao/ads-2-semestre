import { formatarPercentual, formatarReais } from '../lib/despesas'

export default function ListaCategorias({ categorias }) {
  return (
    <ul className="space-y-3">
      {categorias.map((c) => (
        <li key={c.nome}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-slate-800">{c.nome}</span>
            <span className="shrink-0 tabular-nums text-slate-600">
              {formatarReais(c.valor)} <span className="text-slate-400">· {formatarPercentual(c.parte)}</span>
            </span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-tinta" style={{ width: `${Math.min(100, Math.max(0, c.parte * 100))}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
