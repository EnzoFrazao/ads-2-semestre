const vazio = {
  todas: 'Nenhuma tarefa por aqui. Adicione a primeira!',
  pendentes: 'Nenhuma tarefa pendente. Bom trabalho!',
  concluidas: 'Nenhuma tarefa concluída ainda.',
}

// Filho 2: só recebe o array e as funções por props. Não guarda nenhum estado de tarefas.
function Lista({ tarefas, filtro, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-slate-500">
        <p className="text-3xl" aria-hidden="true">✨</p>
        <p className="mt-1 text-sm">{vazio[filtro]}</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className="group flex animate-fade-up items-center gap-3 rounded-xl px-3 py-2.5 ring-1 ring-slate-100 transition hover:bg-slate-50 hover:ring-slate-200"
        >
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => onAlternar(tarefa.id)}
            aria-label={`Concluir ${tarefa.texto}`}
            className="h-5 w-5 cursor-pointer rounded-md accent-indigo-600"
          />
          <span className={`flex-1 transition ${tarefa.concluida ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {tarefa.texto}
          </span>
          <button
            onClick={() => onRemover(tarefa.id)}
            className="rounded-md px-2 py-1 text-sm text-red-600 transition hover:bg-red-50 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
            aria-label={`Remover ${tarefa.texto}`}
          >
            remover
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
