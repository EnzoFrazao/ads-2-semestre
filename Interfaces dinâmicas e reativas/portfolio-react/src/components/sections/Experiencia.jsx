import { experiencias } from '../../data/experiencia.js'
import { cores } from '../../lib/cores.js'
import TituloSecao from '../ui/TituloSecao.jsx'

export default function Experiencia() {
  return (
    <section id="experiencia" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <TituloSecao numero="05." titulo="experiência" />

        <div className="relative">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-neon via-cyan to-purple-500" />
          <ol className="space-y-10 pl-10">
            {experiencias.map((exp) => {
              const c = cores[exp.cor]
              return (
                <li key={exp.id} className="relative">
                  <span className={`absolute -left-[2.6rem] top-1.5 h-3 w-3 rounded-full ${c.fundo} ${c.brilho}`} />
                  <article className={`rounded-sm border border-borda bg-card p-6 transition-all duration-300 ${c.hoverCard}`}>
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-fg">{exp.cargo}</h3>
                        <p className={`mt-0.5 font-mono text-sm ${c.texto}`}>{exp.empresa}</p>
                      </div>
                      <span className="whitespace-nowrap rounded-sm border border-borda px-3 py-1 font-mono text-xs text-fg-dim">
                        {exp.periodo}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-fg-dim">{exp.descricao}</p>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
