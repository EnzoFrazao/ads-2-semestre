import { Link, useParams } from 'react-router-dom'
import { coresCategoria, formatarPreco, itens } from '../data/itens'

function Detalhes() {
  // useParams devolve os parâmetros da URL como strings: em /item/3, id === '3'.
  const { id } = useParams()
  const item = itens.find((i) => i.id === Number(id))

  if (!item) {
    return (
      <section className="py-16 text-center">
        <p className="text-5xl" aria-hidden="true">🍽️</p>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">Item não encontrado</h1>
        <p className="mt-2 text-slate-500">
          Não existe item com id <code className="rounded bg-slate-200 px-1.5 py-0.5">{id}</code>.
        </p>
        <Link to="/itens" className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700">
          Voltar para a listagem
        </Link>
      </section>
    )
  }

  const cor = coresCategoria[item.categoria]
  const anterior = itens.find((i) => i.id === item.id - 1)
  const proximo = itens.find((i) => i.id === item.id + 1)

  return (
    <article className="mx-auto max-w-2xl animate-fade-up space-y-5">
      <Link to="/itens" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900">
        <span aria-hidden="true">←</span> Voltar para a listagem
      </Link>

      <div className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
        <div className={`flex h-52 items-center justify-center bg-gradient-to-br text-8xl ${cor.fundo}`}>
          <span className="animate-float drop-shadow-md" aria-hidden="true">{item.emoji}</span>
        </div>
        <div className="space-y-4 p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cor.selo}`}>{item.categoria}</span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{item.nome}</h1>
            </div>
            <p className="text-2xl font-extrabold text-orange-600">{formatarPreco(item.preco)}</p>
          </div>
          <p className="text-lg leading-relaxed text-slate-600">{item.descricao}</p>
          <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500 ring-1 ring-slate-100">
            O id <strong className="font-mono text-slate-800">{id}</strong> veio da URL (<code>/item/{id}</code>), capturado
            com o hook <code>useParams</code>.
          </p>
        </div>
      </div>

      <div className="flex justify-between gap-3 text-sm font-semibold">
        {anterior ? (
          <Link to={`/item/${anterior.id}`} className="rounded-xl bg-white px-4 py-2.5 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100">
            ← {anterior.nome}
          </Link>
        ) : <span />}
        {proximo && (
          <Link to={`/item/${proximo.id}`} className="rounded-xl bg-white px-4 py-2.5 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100">
            {proximo.nome} →
          </Link>
        )}
      </div>
    </article>
  )
}

export default Detalhes
