import { conceitos, skills } from '../../data/skills.js'
import SkillBar from '../ui/SkillBar.jsx'
import TituloSecao from '../ui/TituloSecao.jsx'

export default function Habilidades() {
  return (
    <section id="habilidades" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <TituloSecao numero="02." titulo="habilidades">
          Stack focada em backend robusto, automações inteligentes e infraestrutura escalável.
        </TituloSecao>

        <div className="grid gap-x-16 gap-y-2 md:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillBar key={skill.nome} {...skill} atraso={i * 80} />
          ))}
        </div>

        <ul className="mt-12 flex flex-wrap gap-2">
          {conceitos.map((conceito) => (
            <li key={conceito} className="rounded-sm border border-neon/30 bg-neon/5 px-2 py-0.5 font-mono text-[0.7rem] text-neon">
              {conceito}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
