import { cores } from '../../lib/cores.js'

export default function Badge({ cor = 'neon', children }) {
  const c = cores[cor]
  return (
    <span className={`rounded-sm border px-2 py-0.5 font-mono text-xs ${c.texto} ${c.borda} ${c.fundoSuave}`}>
      {children}
    </span>
  )
}
