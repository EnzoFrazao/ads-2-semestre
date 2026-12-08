import { cores } from '../../lib/cores.js'
import Badge from './Badge.jsx'

export default function ProjectCard({ projeto, onAbrir }) {
  const c = cores[projeto.cor]

  return (
    <button
      type="button"
      onClick={() => onAbrir(projeto.id)}
      className={`group relative flex h-full w-full flex-col rounded-sm border border-borda bg-card p-6 text-left transition-all duration-300 hover:scale-[1.02] ${c.hoverCard}`}
    >
      <div className="mb-3 flex items-start justify-between">
        <span className="text-2xl" aria-hidden="true">
          {projeto.icone}
        </span>
        <Badge cor={projeto.cor}>{projeto.tag}</Badge>
      </div>
      <h3 className={`mb-2 font-display text-lg font-bold text-fg transition-colors duration-300 ${c.tituloHover}`}>
        {projeto.nome}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-fg-dim">{projeto.descricao}</p>
      <div className="flex flex-wrap gap-1.5">
        {projeto.stack.map((tecnologia) => (
          <span key={tecnologia} className="rounded-sm bg-borda px-2 py-0.5 font-mono text-xs text-fg-dim">
            {tecnologia}
          </span>
        ))}
      </div>
      <span className="mt-auto flex items-center justify-between gap-2 pt-4 font-mono text-xs text-muted">
        <span className="transition-colors group-hover:text-fg-dim">ver detalhes →</span>
        {projeto.fechado && <span>código fechado</span>}
      </span>
      <div
        className={`absolute bottom-0 left-0 h-0.5 w-0 rounded-b-sm bg-gradient-to-r from-transparent to-transparent transition-all duration-500 group-hover:w-full ${c.linha}`}
      />
    </button>
  )
}
