import { useEffect, useState } from 'react'
import Cronometro from './components/Cronometro'
import Formulario from './components/Formulario'
import Lista from './components/Lista'

const FILTROS = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'pendentes', rotulo: 'Pendentes' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
]

// Lifting state up: o estado da lista de tarefas vive no pai (App), o ancestral comum
// de Formulario e Lista. Dados descem por props; eventos sobem por funções recebidas em props.
function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar useEffect', concluida: false },
    { id: 2, texto: 'Fazer o entregável 4', concluida: false },
    { id: 3, texto: 'Revisar lifting state up', concluida: true },
  ])
  const [filtro, setFiltro] = useState('todas')
  const [mostrarCronometro, setMostrarCronometro] = useState(true)

  const pendentes = tarefas.filter((t) => !t.concluida).length
  const concluidas = tarefas.length - pendentes
  const progresso = tarefas.length === 0 ? 0 : Math.round((concluidas / tarefas.length) * 100)

  const visiveis = tarefas.filter((t) => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  // Efeito colateral: sincroniza o título da aba (sistema externo ao React) com o estado.
  // Roda depois da renderização e sempre que `pendentes` mudar.
  useEffect(() => {
    document.title =
      pendentes === 0
        ? 'Tudo em dia!'
        : `${pendentes} tarefa${pendentes > 1 ? 's' : ''} pendente${pendentes > 1 ? 's' : ''}`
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
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-slate-50 to-slate-50 px-4 py-10 sm:py-16">
      <main className="mx-auto max-w-xl animate-fade-up overflow-hidden rounded-3xl bg-white shadow-xl shadow-indigo-500/10 ring-1 ring-slate-200">
        <header className="bg-gradient-to-br from-indigo-600 to-violet-600 px-6 pb-6 pt-7 text-white">
          <h1 className="text-2xl font-extrabold tracking-tight">Gerenciador de tarefas</h1>
          <p className="mt-1 text-indigo-100">
            {pendentes === 0 ? 'Tudo em dia! 🎉' : `${pendentes} pendente${pendentes > 1 ? 's' : ''} de ${tarefas.length}`}
            <span className="text-indigo-200"> · veja o título da aba do navegador</span>
          </p>
          <div className="mt-4" role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso">
            <div className="h-2 overflow-hidden rounded-full bg-white/25">
              <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${progresso}%` }} />
            </div>
            <p className="mt-1.5 text-xs font-medium text-indigo-100">{progresso}% concluído</p>
          </div>
        </header>

        <div className="space-y-5 p-6">
          <Formulario onAdicionar={adicionar} />

          <div className="flex gap-1 rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Filtro de tarefas">
            {FILTROS.map((f) => (
              <button
                key={f.valor}
                role="tab"
                aria-selected={filtro === f.valor}
                onClick={() => setFiltro(f.valor)}
                className={`flex-1 rounded-lg py-1.5 text-sm font-semibold transition ${
                  filtro === f.valor ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {f.rotulo}
              </button>
            ))}
          </div>

          <Lista tarefas={visiveis} filtro={filtro} onAlternar={alternar} onRemover={remover} />
        </div>

        <footer className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          {mostrarCronometro ? (
            <Cronometro />
          ) : (
            <p className="text-sm text-slate-400">Cronômetro desmontado (cleanup executado)</p>
          )}
          <button
            onClick={() => setMostrarCronometro(!mostrarCronometro)}
            className="text-sm font-medium text-indigo-600 underline-offset-2 hover:text-indigo-800 hover:underline"
          >
            {mostrarCronometro ? 'desmontar' : 'montar'} cronômetro
          </button>
        </footer>
      </main>
    </div>
  )
}

export default App
