import { useState } from 'react'

// Parte 1 (exercício guiado): useState devolve [valorAtual, funcaoAtualizadora].
// Cada chamada de setContagem agenda uma nova renderização do componente.
function Contador() {
  const [contagem, setContagem] = useState(0)

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setContagem(contagem - 1)}
        className="h-11 w-11 rounded-xl bg-slate-100 text-xl font-bold text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-200 active:scale-90"
        aria-label="Diminuir"
      >
        −
      </button>
      <span className="min-w-14 text-center text-3xl font-extrabold tabular-nums text-slate-900">{contagem}</span>
      <button
        onClick={() => setContagem(contagem + 1)}
        className="h-11 w-11 rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-90"
        aria-label="Aumentar"
      >
        +
      </button>
      <button
        onClick={() => setContagem(0)}
        className="ml-2 text-sm text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline"
      >
        zerar
      </button>
    </div>
  )
}

export default Contador
