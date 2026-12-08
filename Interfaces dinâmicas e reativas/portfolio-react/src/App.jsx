import { useState } from 'react'
import logo from './assets/logo.svg'
import Badge from './components/ui/Badge.jsx'
import Button from './components/ui/Button.jsx'
import { Carregando, Erro, Vazio } from './components/ui/Estados.jsx'
import FiltroStack from './components/ui/FiltroStack.jsx'
import Modal from './components/ui/Modal.jsx'
import ProjectCard from './components/ui/ProjectCard.jsx'
import RepoCard from './components/ui/RepoCard.jsx'
import SkillBar from './components/ui/SkillBar.jsx'
import TituloSecao from './components/ui/TituloSecao.jsx'
import { projetos } from './data/projetos.js'
import { skills } from './data/skills.js'

// Vitrine provisória dos componentes (substituída na Task 5).
export default function App() {
  const [aberto, setAberto] = useState(null)
  const [filtro, setFiltro] = useState('todos')
  return (
    <main className="fundo-grade mx-auto min-h-screen max-w-6xl space-y-10 p-10">
      <img src={logo} alt="EF" className="h-6" />
      <TituloSecao numero="01." titulo="vitrine">Texto de apoio.</TituloSecao>
      <div className="flex gap-3">
        <Button>primário</Button>
        <Button variante="contorno" href="https://github.com">contorno</Button>
        <Button variante="fantasma">fantasma</Button>
        <Badge cor="rosa">TAG</Badge>
      </div>
      <FiltroStack opcoes={['todos', 'Python']} ativo={filtro} onMudar={setFiltro} />
      <div className="grid gap-5 md:grid-cols-3">
        {projetos.slice(0, 3).map((p) => (
          <ProjectCard key={p.id} projeto={p} onAbrir={setAberto} />
        ))}
      </div>
      <Modal aberto={aberto !== null} titulo={aberto} onFechar={() => setAberto(null)}>
        <p className="text-fg-dim">conteúdo</p>
      </Modal>
      <RepoCard repo={{ id: 1, nome: 'repo', descricao: 'desc', linguagem: 'JS', estrelas: 1, atualizadoEm: '2026-12-01', url: '#' }} />
      <Carregando quantidade={3} />
      <Erro mensagem="Falhou." onTentarDeNovo={() => {}} />
      <Vazio mensagem="Nada." />
      <div className="h-[60vh]" />
      {skills.map((s, i) => (
        <SkillBar key={s.nome} {...s} atraso={i * 80} />
      ))}
    </main>
  )
}
