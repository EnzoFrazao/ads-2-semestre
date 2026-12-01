import { Link } from 'react-router-dom'

const destaques = [
  { emoji: '🧭', titulo: 'Rotas', texto: 'Home, Listagem e Detalhes, cada uma com a sua URL.' },
  { emoji: '🧩', titulo: 'Layout com Outlet', texto: 'NavBar e rodapé escritos uma vez e reaproveitados.' },
  { emoji: '🔗', titulo: 'Rota dinâmica', texto: 'O id da URL vira o item exibido, via useParams.' },
]

function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 p-8 text-white shadow-xl shadow-orange-500/20 sm:p-14">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
        <span className="absolute bottom-6 right-8 hidden animate-float text-8xl drop-shadow-lg sm:block" aria-hidden="true">☕</span>
        <div className="relative max-w-lg">
          <span className="mb-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider">SEMANA 12 · SPA</span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Bem-vindo à Cantina</h1>
          <p className="mt-3 text-lg text-orange-50">
            Uma SPA com React Router: navegue entre as páginas e repare que o navegador nunca recarrega.
          </p>
          <Link
            to="/itens"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-orange-600 shadow-lg shadow-orange-900/10 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Ver o cardápio
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {destaques.map((d, i) => (
          <article
            key={d.titulo}
            style={{ animationDelay: `${i * 80}ms` }}
            className="animate-fade-up rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl" aria-hidden="true">{d.emoji}</span>
            <h2 className="mt-3 font-bold text-slate-900">{d.titulo}</h2>
            <p className="mt-1 text-sm text-slate-600">{d.texto}</p>
          </article>
        ))}
      </section>
    </div>
  )
}

export default Home
