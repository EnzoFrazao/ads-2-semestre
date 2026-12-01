import { formatarMoeda } from '../lib/formatar'

function Carrinho({ itens, total, onRemover, onLimpar }) {
  if (itens.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-slate-500">
        Seu carrinho está vazio.
      </p>
    )
  }

  return (
    <div>
      <ul className="divide-y divide-slate-200">
        {itens.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="font-medium text-slate-900">
                {item.emoji} {item.nome}
              </p>
              <p className="text-sm text-slate-500">
                {item.quantidade} × {formatarMoeda(item.preco)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold">{formatarMoeda(item.preco * item.quantidade)}</span>
              <button
                onClick={() => onRemover(item.id)}
                className="rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50"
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
        <span className="text-xl font-bold text-indigo-700">{formatarMoeda(total)}</span>
      </div>
      <button onClick={onLimpar} className="mt-3 text-sm text-slate-500 underline hover:text-slate-800">
        esvaziar carrinho
      </button>
    </div>
  )
}

export default Carrinho
