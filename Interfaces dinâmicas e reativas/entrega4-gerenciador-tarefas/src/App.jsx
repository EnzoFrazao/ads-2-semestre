import { useEffect, useState } from 'react'
import Cronometro from './components/Cronometro'
import Formulario from './components/Formulario'
import Lista from './components/Lista'

// Lifting state up: o estado da lista de tarefas vive no pai (App), o ancestral comum
// de Formulario e Lista. Dados descem por props; eventos sobem por funções recebidas em props.
function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar useEffect', concluida: false },
    { id: 2, texto: 'Fazer o entregável 4', concluida: false },
  ])
  const [mostrarCronometro, setMostrarCronometro] = useState(true)

  const pendentes = tarefas.filter((t) => !t.concluida).length

  // Efeito colateral: sincroniza o título da aba (sistema externo ao React) com o estado.
  // Roda depois da renderização e sempre que `pendentes` mudar.
  useEffect(() => {
    document.title = pendentes === 0 ? 'Tudo em dia!' : `${pendentes} tarefa${pendentes > 1 ? 's' : ''} pendente${pendentes > 1 ? 's' : ''}`
  }, [pendentes])

  function adicionar(texto) {
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }])
  }

  function alternar(id) {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function remover(id) {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <main className="mx-auto max-w-xl space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <header>
          <h1 className="text-2xl font-bold text-slate-900">Gerenciador de tarefas</h1>
          <p className="text-slate-500">
            {pendentes} pendente(s) de {tarefas.length}. Olhe o título da aba do navegador.
          </p>
        </header>

        <Formulario onAdicionar={adicionar} />
        <Lista tarefas={tarefas} onAlternar={alternar} onRemover={remover} />

        <footer className="flex items-center justify-between border-t border-slate-200 pt-4">
          {mostrarCronometro ? <Cronometro /> : <p className="text-sm text-slate-400">Cronômetro desmontado (cleanup executado)</p>}
          <button
            onClick={() => setMostrarCronometro(!mostrarCronometro)}
            className="text-sm text-indigo-600 underline hover:text-indigo-800"
          >
            {mostrarCronometro ? 'desmontar' : 'montar'} cronômetro
          </button>
        </footer>
      </main>
    </div>
  )
}

export default App
