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
      <header className="bg-indigo-600 px-6 py-8 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-2xl font-bold">Loja Tech</h1>
          <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">🛒 {quantidadeTotal}</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-lg font-semibold">Produtos</h2>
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

          <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-1 text-lg font-semibold">Exercício guiado · contador</h2>
            <p className="mb-3 text-sm text-slate-500">
              Cada clique chama a função atualizadora e o componente renderiza de novo.
            </p>
            <Contador />
          </section>
        </div>

        <aside className="space-y-6 self-start">
          <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-3 text-lg font-semibold">Carrinho</h2>
            <Carrinho itens={carrinho} total={total} onRemover={remover} onLimpar={() => setCarrinho([])} />
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-3 text-lg font-semibold">Checkout</h2>
            {pedido && (
              <p role="status" className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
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
