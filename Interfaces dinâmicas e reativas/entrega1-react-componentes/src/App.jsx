import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

const cards = [
  {
    id: 1,
    tag: 'JSX',
    titulo: 'Sintaxe declarativa',
    descricao: 'JSX mistura marcação e JavaScript: descrevemos o resultado, o React cuida do DOM.',
  },
  {
    id: 2,
    tag: 'Componentes',
    titulo: 'Blocos reutilizáveis',
    descricao: 'Funções que começam com letra maiúscula e devolvem um pedaço de interface.',
  },
  {
    id: 3,
    tag: 'Props',
    titulo: 'Dados de pai para filho',
    descricao: 'Este card é um único componente, renderizado três vezes com dados diferentes.',
  },
]

const conceitos = ['JSX', 'Componentes funcionais', 'Props', 'Fragments', 'Listas com key']

// O App devolve vários elementos irmãos. A regra do elemento raiz único é
// atendida pelo Fragment <> </>, que não cria nenhum nó extra no DOM.
function App() {
  return (
    <>
      <Header titulo="Entrega 1 · Fundamentos de React" />
      <main className="conteudo">
        <section className="cards">
          {cards.map((c) => (
            <Card key={c.id} tag={c.tag} titulo={c.titulo} descricao={c.descricao} />
          ))}
        </section>
        <Lista titulo="O que esta entrega pratica" itens={conceitos} />
      </main>
      <Footer texto="Enzo Frazão · ADS 2º semestre · Interfaces Dinâmicas e Reativas" />
    </>
  )
}

export default App
