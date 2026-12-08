// Caixa branca com título: o mesmo componente envolve cada bloco da página do deputado.
export default function Cartao({ titulo, children, className = '' }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}>
      {titulo && <h2 className="mb-4 text-base font-bold text-slate-900">{titulo}</h2>}
      {children}
    </section>
  )
}

export function Numero({ rotulo, valor, detalhe, texto = false, className = '' }) {
  return (
    <div className={`min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{rotulo}</p>
      <p className={`mt-1 font-extrabold tabular-nums text-tinta ${texto ? 'text-base leading-snug sm:text-lg' : 'text-xl sm:text-2xl'}`}>{valor}</p>
      {detalhe && <p className="mt-0.5 text-xs text-slate-500">{detalhe}</p>}
    </div>
  )
}
