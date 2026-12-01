import { Link, useParams } from 'react-router-dom'
import { itens } from '../data/itens'

function Detalhes() {
  // useParams devolve os parâmetros da URL como strings: em /item/3, id === '3'.
  const { id } = useParams()
  const item = itens.find((i) => i.id === Number(id))

  if (!item) {
    return (
      <section className="py-10 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Item não encontrado</h1>
        <p className="mt-2 text-slate-500">
          Não existe item com id <code className="rounded bg-slate-200 px-1.5">{id}</code>.
        </p>
        <Link to="/itens" className="mt-4 inline-block text-indigo-600 underline">Voltar para a listagem</Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm text-slate-400">ID capturado da URL com useParams: <strong>{id}</strong></p>
      <div className="my-4 text-6xl">{item.emoji}</div>
      <h1 className="text-2xl font-bold text-slate-900">{item.nome}</h1>
      <span className="mt-2 inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
        {item.categoria}
      </span>
      <p className="mt-4 text-slate-600">{item.descricao}</p>
      <Link to="/itens" className="mt-6 inline-block text-indigo-600 underline">← Voltar para a listagem</Link>
    </article>
  )
}

export default Detalhes
