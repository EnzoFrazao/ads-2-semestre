// Refatoração do Card da semana anterior: o CSS escrito à mão virou classes utilitárias.
function Card({ titulo, descricao, tag, children }) {
  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
      {tag && (
        <span className="mb-2 inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
          {tag}
        </span>
      )}
      <h3 className="text-lg font-semibold text-slate-900">{titulo}</h3>
      <p className="mt-1 text-slate-600">{descricao}</p>
      {children && <div className="mt-4 flex gap-2">{children}</div>}
    </article>
  )
}

export default Card
