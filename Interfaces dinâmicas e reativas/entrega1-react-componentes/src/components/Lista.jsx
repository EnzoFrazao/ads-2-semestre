// Recebe um array de strings via props e renderiza uma <ul> com .map().
// Cada <li> precisa de uma `key` única para o React identificar o item entre renderizações.
function Lista({ titulo, itens }) {
  return (
    <section className="lista">
      <h2>{titulo}</h2>
      <ul>
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Lista
