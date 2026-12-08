const base =
  'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-mono text-sm transition-all duration-300'

const variantes = {
  primario: 'bg-neon font-semibold text-void shadow-[0_0_20px_#00ff8755] hover:shadow-[0_0_40px_#00ff87aa]',
  contorno: 'border border-borda text-fg-dim hover:border-cyan hover:text-cyan',
  fantasma: 'border border-neon text-neon hover:bg-neon hover:text-void hover:shadow-[0_0_20px_#00ff8766]',
}

// Vira <a> quando recebe href; links externos abrem em nova aba.
export default function Button({ variante = 'primario', href, className = '', children, ...resto }) {
  const classes = `${base} ${variantes[variante]} ${className}`

  if (href) {
    const externo = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
        {...resto}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...resto}>
      {children}
    </button>
  )
}
