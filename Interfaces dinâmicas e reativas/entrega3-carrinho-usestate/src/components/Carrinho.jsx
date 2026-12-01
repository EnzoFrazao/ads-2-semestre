import { formatarMoeda } from '../lib/formatar'

function Carrinho({ itens, total, onAlterarQuantidade, onRemover, onLimpar }) {
  if (itens.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <p className="text-3xl" aria-hidden="true">🛒</p>
        <p className="mt-2 font-medium text-slate-700">Seu carrinho está vazio</p>
        <p className="text-sm text-slate-500">Adicione um produto para começar.</p>
      </div>
    )
  }

  return (
    <div>
      <ul className="divide-y divide-slate-100">
        {itens.map((item) => (
          <li key={item.id} className="animate-fade-up py-3">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-slate-900">
                <span aria-hidden="true">{item.emoji}</span> {item.nome}
              </p>
              <span className="font-semibold tabular-nums">{formatarMoeda(item.preco * item.quantidade)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
                <button
                  onClick={() => onAlterarQuantidade(item.id, -1)}
                  className="h-7 w-7 rounded-md font-bold text-slate-700 transition hover:bg-white active:scale-90"
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                >
                  −
                </button>
                <span className="w-6 text-center text-sm font-semibold tabular-nums">{item.quantidade}</span>
                <button
                  onClick={() => onAlterarQuantidade(item.id, 1)}
                  className="h-7 w-7 rounded-md font-bold text-slate-700 transition hover:bg-white active:scale-90"
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => onRemover(item.id)}
                className="rounded-md px-2 py-1 text-sm text-red-600 transition hover:bg-red-50"
                aria-label={`Remover ${item.nome}`}
              >
                remover
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
        <span className="text-lg font-semibold">Total</span>
        <span className="text-2xl font-extrabold tabular-nums text-indigo-700">{formatarMoeda(total)}</span>
      </div>
      <button onClick={onLimpar} className="mt-3 text-sm text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline">
        esvaziar carrinho
      </button>
    </div>
  )
}

export default Carrinho
