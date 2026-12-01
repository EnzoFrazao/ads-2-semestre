// Refatoração do Card da semana anterior: o CSS escrito à mão virou classes utilitárias.
function Card({ titulo, descricao, tag, children }) {
  return (
    <article className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
      {tag && (
        <span className="mb-3 inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
          {tag}
        </span>
      )}
      <h3 className="text-lg font-semibold tracking-tight text-slate-900">{titulo}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{descricao}</p>
      {children && <div className="mt-4 flex gap-2">{children}</div>}
    </article>
  )
}

export default Card
