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
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
        Adicionar
      </button>
    </form>
  )
}

export default Formulario
