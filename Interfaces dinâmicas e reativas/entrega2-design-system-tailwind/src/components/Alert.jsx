const estilos = {
  success: { caixa: 'border-emerald-300 bg-emerald-50 text-emerald-800', icone: '✔' },
  error: { caixa: 'border-red-300 bg-red-50 text-red-800', icone: '✖' },
  warning: { caixa: 'border-amber-300 bg-amber-50 text-amber-800', icone: '!' },
}

function Alert({ variant = 'success', title, children }) {
  const { caixa, icone } = estilos[variant]
  return (
    <div role="alert" className={`flex items-start gap-3 rounded-lg border p-4 ${caixa}`}>
      <span aria-hidden="true" className="font-bold">{icone}</span>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm">{children}</p>
      </div>
    </div>
  )
}

export default Alert
