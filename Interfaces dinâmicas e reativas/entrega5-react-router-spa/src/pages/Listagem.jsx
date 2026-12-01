import { Link } from 'react-router-dom'
import { itens } from '../data/itens'

function Listagem() {
  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Cardápio</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {itens.map((item) => (
          // Cada link aponta para a rota dinâmica /item/:id
          <Link
            key={item.id}
            to={`/item/${item.id}`}
            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mb-3 text-4xl">{item.emoji}</div>
            <h2 className="font-semibold text-slate-900">{item.nome}</h2>
            <p className="text-sm text-slate-500">{item.categoria}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Listagem
