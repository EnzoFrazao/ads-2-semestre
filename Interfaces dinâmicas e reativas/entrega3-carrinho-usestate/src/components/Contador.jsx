import { useState } from 'react'

// Parte 1 (exercício guiado): useState devolve [valorAtual, funcaoAtualizadora].
// Cada chamada de setContagem agenda uma nova renderização do componente.
function Contador() {
  const [contagem, setContagem] = useState(0)

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setContagem(contagem - 1)}
        className="h-10 w-10 rounded-lg bg-slate-200 text-xl font-bold hover:bg-slate-300"
        aria-label="Diminuir"
      >
        −
      </button>
      <span className="min-w-12 text-center text-2xl font-semibold tabular-nums">{contagem}</span>
      <button
        onClick={() => setContagem(contagem + 1)}
        className="h-10 w-10 rounded-lg bg-indigo-600 text-xl font-bold text-white hover:bg-indigo-700"
        aria-label="Aumentar"
      >
        +
      </button>
      <button
        onClick={() => setContagem(0)}
        className="ml-2 text-sm text-slate-500 underline hover:text-slate-800"
      >
        zerar
      </button>
    </div>
  )
}

export default Contador
