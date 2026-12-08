const formatoData = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' })

export default function RepoCard({ repo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-sm border border-borda bg-card p-5 transition-all duration-300 hover:border-cyan/40 hover:shadow-[0_0_30px_#00d4ff18]"
    >
      <h3 className="mb-2 break-words font-mono text-sm font-semibold text-fg transition-colors group-hover:text-cyan">
        {repo.nome}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-fg-dim">{repo.descricao}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
        {repo.linguagem && <span className="text-neon">● {repo.linguagem}</span>}
        <span>★ {repo.estrelas}</span>
        <span>atualizado em {formatoData.format(new Date(repo.atualizadoEm))}</span>
      </div>
    </a>
  )
}
