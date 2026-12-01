const cores = {
  neutral: { caixa: 'bg-slate-100 text-slate-700', ponto: 'bg-slate-400' },
  success: { caixa: 'bg-emerald-100 text-emerald-800', ponto: 'bg-emerald-500' },
  warning: { caixa: 'bg-amber-100 text-amber-800', ponto: 'bg-amber-500' },
  danger: { caixa: 'bg-red-100 text-red-800', ponto: 'bg-red-500' },
  info: { caixa: 'bg-sky-100 text-sky-800', ponto: 'bg-sky-500' },
}

function Badge({ color = 'neutral', children }) {
  const { caixa, ponto } = cores[color]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${caixa}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${ponto}`} aria-hidden="true" />
      {children}
    </span>
  )
}

export default Badge
