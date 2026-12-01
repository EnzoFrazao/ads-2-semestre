import { useState } from 'react'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'
import Contador from './components/Contador'
import ProdutoCard from './components/ProdutoCard'
import { produtos } from './data/produtos'

function App() {
  const [carrinho, setCarrinho] = useState([])
  const [pedido, setPedido] = useState(null)

  // Nunca alteramos o array do estado (carrinho.push). Criamos um array NOVO com o
  // spread operator, e o React percebe que a referência mudou e renderiza de novo.
  function adicionar(produto) {
    setPedido(null)
    const existente = carrinho.find((item) => item.id === produto.id)
    if (existente) {
      setCarrinho(
        carrinho.map((item) => (item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item)),
      )
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }])
    }
  }

  // Aumenta ou diminui a quantidade; ao chegar em zero o item sai do carrinho.
  function alterarQuantidade(id, delta) {
    setCarrinho(
      carrinho
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade + delta } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  function remover(id) {
    setCarrinho(carrinho.filter((item) => item.id !== id))
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
  const quantidadeTotal = carrinho.reduce((soma, item) => soma + item.quantidade, 0)

  function finalizar(dados) {
    setPedido({ ...dados, total, itens: quantidadeTotal })
    setCarrinho([])
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Loja Tech</h1>
            <p className="text-indigo-100">Equipamentos para o seu setup</p>
          </div>
          <div
            className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-semibold backdrop-blur"
            aria-label={`${quantidadeTotal} itens no carrinho`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4h2l2.4 11h10.2L20 7H6.5" />
              <circle cx="9" cy="19.5" r="1.4" />
              <circle cx="17" cy="19.5" r="1.4" />
            </svg>
            <span className="tabular-nums">{quantidadeTotal}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-8">
          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight">Produtos</h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {produtos.map((p) => (
                <ProdutoCard
                  key={p.id}
                  produto={p}
                  quantidadeNoCarrinho={carrinho.find((i) => i.id === p.id)?.quantidade ?? 0}
                  onAdicionar={adicionar}
                />
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-1 text-lg font-bold">Exercício guiado · contador</h2>
            <p className="mb-4 text-sm text-slate-500">
              Cada clique chama a função atualizadora e o componente renderiza de novo.
            </p>
            <Contador />
          </section>
        </div>

        <aside className="space-y-6 self-start lg:sticky lg:top-6">
          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-4 text-lg font-bold">Carrinho</h2>
            <Carrinho
              itens={carrinho}
              total={total}
              onAlterarQuantidade={alterarQuantidade}
              onRemover={remover}
              onLimpar={() => setCarrinho([])}
            />
          </section>

          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-4 text-lg font-bold">Checkout</h2>
            {pedido && (
              <p role="status" className="mb-4 animate-fade-up rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800 ring-1 ring-emerald-200">
                Obrigado, {pedido.nome}! Pedido de {pedido.itens} item(ns) confirmado. Enviamos o recibo para{' '}
                {pedido.email}.
              </p>
            )}
            <Checkout total={total} onFinalizar={finalizar} />
          </section>
        </aside>
      </main>
    </div>
  )
}

export default App
