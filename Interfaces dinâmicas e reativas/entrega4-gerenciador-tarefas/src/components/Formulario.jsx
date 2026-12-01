import { useState } from 'react'

// Filho 1: guarda só o texto digitado (estado que só ele precisa).
// A lista de tarefas mora no App; o Formulario avisa "tem tarefa nova" pela função recebida em props.
function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    if (texto.trim() === '') return
    onAdicionar(texto.trim())
    setTexto('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nova tarefa..."
        aria-label="Nova tarefa"
        className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
      />
      <button
        type="submit"
        className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
      >
        Adicionar
      </button>
    </form>
  )
}

export default Formulario
