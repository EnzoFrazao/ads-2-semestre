function Card({ titulo, descricao, tag }) {
  return (
    <article className="card">
      <span className="card__tag">{tag}</span>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </article>
  )
}

export default Card
