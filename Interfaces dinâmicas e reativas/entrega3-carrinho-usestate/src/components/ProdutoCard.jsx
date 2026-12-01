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
    <article className="group flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
      <div className="relative mb-4 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 text-5xl transition group-hover:scale-[1.02]">
        <span className="drop-shadow-sm transition group-hover:scale-110">{produto.emoji}</span>
        {quantidadeNoCarrinho > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-bold text-white">
            {quantidadeNoCarrinho} no carrinho
          </span>
        )}
      </div>
      <h3 className="font-semibold text-slate-900">{produto.nome}</h3>
      <p className="mb-4 text-lg font-bold text-indigo-700">{formatarMoeda(produto.preco)}</p>
      <button
        onClick={handleClick}
        className={`mt-auto flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-white transition duration-200 active:scale-95 ${
          adicionado ? 'bg-emerald-500' : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {adicionado ? (
          <>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 13 4 4L19 7" />
            </svg>
            Adicionado!
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Adicionar
          </>
        )}
      </button>
    </article>
  )
}

export default ProdutoCard
