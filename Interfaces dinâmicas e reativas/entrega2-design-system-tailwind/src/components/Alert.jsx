// Cada variante define cores (caixa e ícone) e o ícone em SVG. Nomes de classe completos,
// para o Tailwind conseguir enxergá-los no código.
const estilos = {
  success: {
    caixa: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    icone: 'bg-emerald-500 text-white',
    path: 'm5 13 4 4L19 7',
  },
  error: {
    caixa: 'border-red-200 bg-red-50 text-red-900',
    icone: 'bg-red-500 text-white',
    path: 'M6 6l12 12M18 6 6 18',
  },
  warning: {
    caixa: 'border-amber-200 bg-amber-50 text-amber-900',
    icone: 'bg-amber-500 text-white',
    path: 'M12 7v6m0 4h.01',
  },
}

function Alert({ variant = 'success', title, children }) {
  const { caixa, icone, path } = estilos[variant]
  return (
    <div role="alert" className={`flex animate-fade-up items-start gap-3 rounded-xl border p-4 ${caixa}`}>
      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${icone}`}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={path} />
        </svg>
      </span>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm opacity-90">{children}</p>
      </div>
    </div>
  )
}

export default Alert
