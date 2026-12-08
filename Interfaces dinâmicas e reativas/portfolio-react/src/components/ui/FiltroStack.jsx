export default function FiltroStack({ opcoes, ativo, onMudar }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por tecnologia">
      {opcoes.map((opcao) => {
        const selecionado = opcao === ativo
        return (
          <button
            key={opcao}
            type="button"
            aria-pressed={selecionado}
            onClick={() => onMudar(opcao)}
            className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
              selecionado
                ? 'border-neon bg-neon/10 text-neon shadow-[0_0_12px_#00ff8733]'
                : 'border-borda text-fg-dim hover:border-fg-dim hover:text-fg'
            }`}
          >
            {opcao}
          </button>
        )
      })}
    </div>
  )
}
