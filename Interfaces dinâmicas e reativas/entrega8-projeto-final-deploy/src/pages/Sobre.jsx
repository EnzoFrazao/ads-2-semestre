import { useEffect } from 'react'
import Card from '../components/Card'

const tecnologias = [
  ['React 19', 'Interface com componentes funcionais e hooks'],
  ['Vite', 'Servidor de desenvolvimento e build de produção'],
  ['React Router', 'Rotas, layout aninhado, rota dinâmica e parâmetros de busca'],
  ['Tailwind CSS 3', 'Estilo utilitário, responsivo e com modo escuro'],
  ['Context API', 'Tema e favoritos globais, persistidos no localStorage'],
  ['PokéAPI', 'Fonte pública dos dados'],
]

function Sobre() {
  useEffect(() => {
    document.title = 'Sobre · Pokédex'
  }, [])

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Sobre o projeto</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Projeto final da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas (ADS, 2º semestre).
        Reúne o que foi estudado ao longo do curso em uma única aplicação.
      </p>
      <Card>
        <h2 className="mb-4 font-bold">Tecnologias</h2>
        <dl className="space-y-3 text-sm">
          {tecnologias.map(([nome, descricao]) => (
            <div key={nome} className="flex flex-col sm:flex-row sm:gap-3">
              <dt className="w-36 shrink-0 font-bold text-indigo-600 dark:text-indigo-400">{nome}</dt>
              <dd className="text-slate-600 dark:text-slate-300">{descricao}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  )
}

export default Sobre
