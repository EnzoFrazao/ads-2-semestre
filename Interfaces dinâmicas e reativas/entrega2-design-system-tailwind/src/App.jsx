import Alert from './components/Alert'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'

function Secao({ titulo, children }) {
  return (
    <section className="space-y-4">
      <h2 className="border-b border-slate-200 pb-2 text-xl font-semibold text-slate-800">{titulo}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-indigo-600 px-6 py-10 text-center text-white">
        <h1 className="text-3xl font-bold">Biblioteca de componentes</h1>
        <p className="mt-1 text-indigo-100">Button, Badge, Input, Card e Alert, estilizados com Tailwind CSS</p>
      </header>

      <main className="mx-auto max-w-4xl space-y-10 px-6 py-10">
        <Secao titulo="Button · variant e size">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button size="sm">Pequeno</Button>
            <Button size="lg">Grande</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Secao>

        <Secao titulo="Badge · color">
          <div className="flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge color="success">Success</Badge>
            <Badge color="warning">Warning</Badge>
            <Badge color="danger">Danger</Badge>
            <Badge color="info">Info</Badge>
          </div>
        </Secao>

        <Secao titulo="Input">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input id="nome" label="Nome" placeholder="Seu nome" />
            <Input id="email" label="E-mail" type="email" placeholder="voce@exemplo.com" hint="Nunca compartilhamos seu e-mail." />
          </div>
        </Secao>

        <Secao titulo="Card (refatorado com Tailwind)">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card tag="UI" titulo="Componentes" descricao="Cada variação visual é decidida por uma prop.">
              <Button size="sm">Ver mais</Button>
            </Card>
            <Card tag="Tailwind" titulo="Utilitárias" descricao="Sem arquivo CSS por componente: o estilo mora na marcação." />
            <Card tag="Props" titulo="Reuso" descricao="O mesmo Card aceita ou não ações como children.">
              <Button size="sm" variant="secondary">Ação</Button>
              <Button size="sm" variant="danger">Excluir</Button>
            </Card>
          </div>
        </Secao>

        <Secao titulo="Alert · success, error e warning (desafio)">
          <div className="space-y-3">
            <Alert variant="success" title="Tudo certo">Cadastro salvo com sucesso.</Alert>
            <Alert variant="error" title="Algo deu errado">Não foi possível conectar ao servidor.</Alert>
            <Alert variant="warning" title="Atenção">Sua sessão expira em 5 minutos.</Alert>
          </div>
        </Secao>
      </main>
    </div>
  )
}

export default App
