import { MESES, formatarReais, formatarReaisCurto } from '../lib/despesas'

// Barras feitas só com divs e Tailwind: a altura é a proporção do mês em relação ao maior.
export default function GraficoMensal({ porMes }) {
  const maior = Math.max(...porMes, 1)

  return (
    <figure>
      <div className="flex h-44 items-end gap-1 sm:gap-2" role="list" aria-label="Gasto por mês">
        {porMes.map((valor, i) => {
          const altura = Math.max(0, (valor / maior) * 100)
          return (
            <div key={MESES[i]} role="listitem" className="group flex h-full flex-1 flex-col items-center justify-end" title={`${MESES[i]}: ${formatarReais(valor)}`}>
              <span className="mb-1 hidden text-[10px] font-semibold text-slate-500 sm:block">{valor > 0 ? formatarReaisCurto(valor) : ''}</span>
              <div className="w-full rounded-t-md bg-emerald-500 transition group-hover:bg-emerald-600" style={{ height: `${altura}%`, minHeight: valor > 0 ? 3 : 0 }} />
              <span className="sr-only">
                {MESES[i]}: {formatarReais(valor)}
              </span>
            </div>
          )
        })}
      </div>
      <div className="mt-1 flex gap-1 border-t border-slate-200 pt-1 sm:gap-2" aria-hidden="true">
        {MESES.map((m) => (
          <span key={m} className="flex-1 text-center text-[11px] text-slate-500">
            {m}
          </span>
        ))}
      </div>
    </figure>
  )
}
