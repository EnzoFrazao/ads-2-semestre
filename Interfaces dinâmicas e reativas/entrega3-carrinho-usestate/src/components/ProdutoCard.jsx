import { useState } from 'react'
import { formatarMoeda } from '../lib/formatar'

function ProdutoCard({ produto, quantidadeNoCarrinho, onAdicionar }) {
  // Estado local só para o feedback visual do botão depois do clique.
  const [adicionado, setAdicionado] = useState(false)

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
    setTimeout(() => setAdicionado(false), 900)
  }

  return (
    <article className="flex flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-slate-100 text-5xl">
        {produto.emoji}
      </div>
      <h3 className="font-semibold text-slate-900">{produto.nome}</h3>
      <p className="mb-3 text-slate-600">{formatarMoeda(produto.preco)}</p>
      <button
        onClick={handleClick}
        className={`mt-auto rounded-lg px-4 py-2 font-medium text-white transition ${
          adicionado ? 'bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {adicionado ? '✔ Adicionado!' : 'Adicionar ao carrinho'}
      </button>
      {quantidadeNoCarrinho > 0 && (
        <p className="mt-2 text-center text-xs text-slate-500">{quantidadeNoCarrinho} no carrinho</p>
      )}
    </article>
  )
}

export default ProdutoCard
