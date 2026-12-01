import Card from '../components/Card'

const estrutura = [
  ['components/', 'Peças reutilizáveis (Button, Card, Header, Footer, Layout)'],
  ['pages/', 'Uma tela por rota (Home, Pokemons, Sobre)'],
  ['services/', 'Acesso à API (api.js)'],
  ['contexts/', 'Estado global via Context API (ThemeContext)'],
  ['hooks/', 'Hooks próprios (useTheme)'],
]

function Sobre() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Sobre o projeto</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Entrega parcial do projeto final. O foco é uma base organizada para o projeto crescer.
      </p>
      <Card>
        <h2 className="mb-3 font-semibold">Estrutura de pastas</h2>
        <dl className="space-y-2 text-sm">
          {estrutura.map(([pasta, descricao]) => (
            <div key={pasta} className="flex flex-col sm:flex-row sm:gap-3">
              <dt className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">src/{pasta}</dt>
              <dd className="text-slate-600 dark:text-slate-300">{descricao}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  )
}

export default Sobre
