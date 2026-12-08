import { useEffect, useState } from 'react'
import { links } from '../../data/links.js'
import Button from '../ui/Button.jsx'

export default function Hero() {
  const [glitch, setGlitch] = useState(false)

  // A cada 5 s o nome "treme" por 200 ms.
  useEffect(() => {
    let desligar
    const intervalo = setInterval(() => {
      setGlitch(true)
      desligar = setTimeout(() => setGlitch(false), 200)
    }, 5000)
    // Cleanup: sem isso, o timer continuaria rodando depois de o componente sair da tela.
    return () => {
      clearInterval(intervalo)
      clearTimeout(desligar)
    }
  }, [])

  return (
    <section id="sobre" className="relative flex min-h-screen items-center pt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2">
        <div className="animate-fade-up">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-12 bg-neon" />
            <span className="font-mono text-xs uppercase tracking-widest text-neon">disponível para projetos</span>
            <span className="h-2 w-2 animate-blink rounded-full bg-neon shadow-[0_0_8px_#00ff87]" />
          </div>

          <h1
            className={`mb-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-tight ${glitch ? 'animate-glitch' : ''}`}
          >
            <span className="text-fg">Enzo</span>{' '}
            {/* A Orbitron desenha o til como um traço inclinado ("Frazào"); o protótipo do Figma usa "Frazao". */}
            <span className="text-neon [text-shadow:0_0_30px_#00ff8766]">Frazao</span>
          </h1>

          <p className="mb-6 font-mono text-lg text-cyan">
            Backend & Applied AI Engineer<span className="animate-blink text-neon">|</span>
          </p>

          <p className="mb-8 max-w-md text-base leading-relaxed text-fg-dim">
            Desenvolvedor que constrói sistemas back-end, automações e agentes de IA. Fundador da{' '}
            <span className="text-neon">SafeWork</span> — visão computacional para segurança do trabalho. Hoje
            desenvolvo o Agiliza Transparência para o <span className="text-cyan">Governo do Maranhão</span>.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button href="#projetos">ver projetos →</Button>
            <Button variante="contorno" href={links.github}>
              github ↗
            </Button>
            <Button variante="contorno" href={links.linkedin}>
              linkedin ↗
            </Button>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  )
}

function Terminal() {
  return (
    <div className="relative animate-fade-up [animation-delay:0.2s]">
      <div className="overflow-hidden rounded-sm border border-borda bg-surface shadow-[0_0_60px_#00ff8710]">
        <div className="flex items-center gap-2 border-b border-borda bg-card px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-muted">enzo@safework ~</span>
        </div>
        <div className="overflow-x-auto p-5 font-mono text-sm leading-[1.8]">
          <Comando>whoami</Comando>
          <p className="text-fg">enzo_frazao_vencio</p>
          <Comando>cat skills.json</Comando>
          <p className="text-borda">{'{'}</p>
          <ParJson chave="backend" valor="Python, PHP, Laravel" cor="text-neon" virgula />
          <ParJson chave="infra" valor="Docker, Redis, PostgreSQL" cor="text-purple-500" virgula />
          <ParJson chave="ai" valor="n8n, LLMs, Computer Vision" cor="text-amber-500" />
          <p className="text-borda">{'}'}</p>
          <Comando>echo $LOCATION</Comando>
          <p className="text-fg">São Luís, MA 🇧🇷</p>
          <Comando>status</Comando>
          <p>
            <span className="text-neon">●</span> <span className="text-fg">open to work & collab</span>
            <span className="ml-1 animate-blink text-neon">_</span>
          </p>
        </div>
      </div>

      <div className="absolute -bottom-6 right-0 animate-float rounded-sm border border-cyan/20 bg-card p-4 shadow-[0_0_20px_#00d4ff18] sm:-right-6">
        <p className="font-display text-2xl font-bold text-cyan">12+</p>
        <p className="font-mono text-xs text-fg-dim">projetos</p>
      </div>
      <div className="absolute -top-6 left-0 animate-float rounded-sm border border-neon/20 bg-card p-4 shadow-[0_0_20px_#00ff8718] [animation-delay:2s] sm:-left-6">
        <p className="font-display text-2xl font-bold text-neon">2+</p>
        <p className="font-mono text-xs text-fg-dim">anos de código</p>
      </div>
    </div>
  )
}

function Comando({ children }) {
  return (
    <p className="mt-2 first:mt-0">
      <span className="text-neon">$</span> <span className="text-fg-dim">{children}</span>
    </p>
  )
}

function ParJson({ chave, valor, cor, virgula = false }) {
  return (
    <p className="pl-4">
      <span className="text-cyan">"{chave}"</span>
      <span className="text-borda">:</span> <span className={cor}>"{valor}"</span>
      {virgula && <span className="text-borda">,</span>}
    </p>
  )
}
