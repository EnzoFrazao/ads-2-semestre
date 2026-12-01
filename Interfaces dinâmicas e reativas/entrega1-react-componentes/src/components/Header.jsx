function Header({ titulo }) {
  return (
    <header className="header">
      <span className="header__selo">SEMANA 08 · REACT</span>
      <h1>{titulo}</h1>
      <p>Primeira aplicação React: componentes funcionais, JSX e props.</p>
    </header>
  )
}

export default Header
