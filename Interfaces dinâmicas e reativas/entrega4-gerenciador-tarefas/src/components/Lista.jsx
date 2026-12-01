// Filho 2: só recebe o array e as funções por props. Não guarda nenhum estado de tarefas.
function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="py-6 text-center text-slate-500">Nenhuma tarefa por aqui. Adicione a primeira!</p>
  }

  return (
    <ul className="divide-y divide-slate-200">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center gap-3 py-3">
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => onAlternar(tarefa.id)}
            aria-label={`Concluir ${tarefa.texto}`}
            className="h-5 w-5 accent-indigo-600"
          />
          <span className={`flex-1 ${tarefa.concluida ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {tarefa.texto}
          </span>
          <button
            onClick={() => onRemover(tarefa.id)}
            className="rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50"
          >
            remover
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
