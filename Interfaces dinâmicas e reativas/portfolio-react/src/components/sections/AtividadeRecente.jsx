import { useRepositorios } from '../../hooks/useRepositorios.js'
import { Carregando, Erro, Vazio } from '../ui/Estados.jsx'
import RepoCard from '../ui/RepoCard.jsx'
import TituloSecao from '../ui/TituloSecao.jsx'

// Dados reais da API do GitHub, com os 4 estados: carregando, erro, vazio e sucesso.
export default function AtividadeRecente() {
  const { status, repos, erro, tentarDeNovo } = useRepositorios()

  return (
    <section id="atividade" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <TituloSecao numero="04." titulo="atividade recente">
          Os repositórios públicos em que mexi por último, direto da API do GitHub.
        </TituloSecao>

        {status === 'carregando' && <Carregando />}
        {status === 'erro' && <Erro mensagem={erro} onTentarDeNovo={tentarDeNovo} />}
        {status === 'vazio' && <Vazio mensagem="Nenhum repositório público encontrado." />}
        {status === 'sucesso' && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
