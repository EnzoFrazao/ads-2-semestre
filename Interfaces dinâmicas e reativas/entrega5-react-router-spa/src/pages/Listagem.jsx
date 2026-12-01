import { useState } from 'react'
import { Link } from 'react-router-dom'
import { coresCategoria, formatarPreco, itens } from '../data/itens'

const categorias = ['Todos', ...Object.keys(coresCategoria)]

function Listagem() {
  const [categoria, setCategoria] = useState('Todos')
  const visiveis = categoria === 'Todos' ? itens : itens.filter((i) => i.categoria === categoria)

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Cardápio</h1>
          <p className="text-slate-500">Escolha um item para ver os detalhes.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCategoria(c)}
              aria-pressed={categoria === c}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                categoria === c
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((item, i) => (
          // Cada link aponta para a rota dinâmica /item/:id
          <Link
            key={item.id}
            to={`/item/${item.id}`}
            style={{ animationDelay: `${i * 60}ms` }}
            className="group animate-fade-up overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10"
          >
            <div className={`flex h-32 items-center justify-center bg-gradient-to-br text-6xl ${coresCategoria[item.categoria].fundo}`}>
              <span className="transition duration-200 group-hover:scale-110">{item.emoji}</span>
            </div>
            <div className="p-5">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${coresCategoria[item.categoria].selo}`}>
                {item.categoria}
              </span>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h2 className="font-bold text-slate-900">{item.nome}</h2>
                <span className="font-bold text-orange-600">{formatarPreco(item.preco)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Listagem
