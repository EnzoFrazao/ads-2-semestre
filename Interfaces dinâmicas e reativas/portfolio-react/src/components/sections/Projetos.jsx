import { useState } from 'react'
import { links } from '../../data/links.js'
import { projetos } from '../../data/projetos.js'
import { filtrarProjetos, opcoesDeFiltro } from '../../lib/filtros.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import FiltroStack from '../ui/FiltroStack.jsx'
import Modal from '../ui/Modal.jsx'
import ProjectCard from '../ui/ProjectCard.jsx'
import TituloSecao from '../ui/TituloSecao.jsx'

const opcoes = opcoesDeFiltro(projetos)

// Lifting state up: o filtro e o projeto aberto vivem aqui, no pai.
// FiltroStack, ProjectCard e Modal recebem o valor e uma função para avisar mudanças.
export default function Projetos() {
  const [filtro, setFiltro] = useState('todos')
  const [projetoAberto, setProjetoAberto] = useState(null)

  const visiveis = filtrarProjetos(projetos, filtro)
  const projeto = projetos.find((p) => p.id === projetoAberto)

  function fecharModal() {
    setProjetoAberto(null)
  }

  return (
    <section id="projetos" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <TituloSecao numero="03." titulo="projetos">
          Do governo ao empreendedorismo — sistemas que resolvem problemas reais.
        </TituloSecao>

        <FiltroStack opcoes={opcoes} ativo={filtro} onMudar={setFiltro} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((p) => (
            <ProjectCard key={p.id} projeto={p} onAbrir={setProjetoAberto} />
          ))}
        </div>

        <p className="mt-8 text-center">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-neon hover:underline">
            ver todos no github →
          </a>
        </p>
      </div>

      <Modal aberto={Boolean(projeto)} titulo={projeto?.nome} onFechar={fecharModal}>
        {projeto && (
          <>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-3xl" aria-hidden="true">
                {projeto.icone}
              </span>
              <Badge cor={projeto.cor}>{projeto.tag}</Badge>
            </div>
            <p className="mb-6 leading-relaxed text-fg-dim">{projeto.descricaoLonga}</p>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">stack</h3>
            <ul className="mb-6 flex flex-wrap gap-1.5">
              {projeto.stack.map((tecnologia) => (
                <li key={tecnologia} className="rounded-sm bg-borda px-2 py-0.5 font-mono text-xs text-fg">
                  {tecnologia}
                </li>
              ))}
            </ul>
            {projeto.fechado && (
              <p className="font-mono text-xs text-muted">
                Código fechado: projeto de empresa ou cliente, sem repositório público.
              </p>
            )}
            {(projeto.link || projeto.demo) && (
              <div className="flex flex-wrap gap-3">
                {projeto.link && <Button href={projeto.link}>ver no GitHub ↗</Button>}
                {projeto.demo && (
                  <Button variante="contorno" href={projeto.demo}>
                    ver no ar ↗
                  </Button>
                )}
              </div>
            )}
          </>
        )}
      </Modal>
    </section>
  )
}
