import { useRef } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { cores } from '../../lib/cores.js'

export default function SkillBar({ nome, nivel, cor, atraso }) {
  const ref = useRef(null)
  const visivel = useInView(ref)
  const c = cores[cor]

  return (
    <div ref={ref} className="mb-5">
      <div className="mb-1 flex justify-between">
        <span className="font-mono text-sm text-fg">{nome}</span>
        <span className={`font-mono text-xs ${c.texto}`}>{nivel}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-borda" role="progressbar" aria-label={nome} aria-valuenow={nivel} aria-valuemin={0} aria-valuemax={100}>
        {/* Largura e atraso são valores numéricos dinâmicos: por isso ficam em style. */}
        <div
          className={`h-full rounded-full bg-gradient-to-r transition-all duration-1000 ${c.barra} ${visivel ? c.brilho : ''}`}
          style={{ width: visivel ? `${nivel}%` : '0%', transitionDelay: `${atraso}ms` }}
        />
      </div>
    </div>
  )
}
