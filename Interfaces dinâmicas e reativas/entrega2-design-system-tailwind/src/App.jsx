import Alert from './components/Alert'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'

function Secao({ numero, titulo, children }) {
  return (
    <section className="animate-fade-up space-y-5">
      <h2 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-slate-900">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
          {numero}
        </span>
        {titulo}
      </h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-6 pb-20 pt-14 text-center text-white">
        <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-36 -right-12 h-64 w-64 rounded-full bg-white/10" aria-hidden="true" />
        <div className="relative">
          <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider">
            SEMANA 09 · DESIGN SYSTEM
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Biblioteca de componentes</h1>
          <p className="mx-auto mt-3 max-w-xl text-indigo-100">
            Button, Badge, Input, Card e Alert, estilizados com Tailwind CSS e controlados por props.
          </p>
        </div>
      </header>

      <main className="relative mx-auto -mt-10 max-w-4xl space-y-12 rounded-t-3xl bg-slate-50 px-6 py-10">
        <Secao numero="1" titulo="Button · variant e size">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button size="sm">Pequeno</Button>
            <Button size="lg">Grande</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Secao>

        <Secao numero="2" titulo="Badge · color">
          <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <Badge>Neutral</Badge>
            <Badge color="success">Success</Badge>
            <Badge color="warning">Warning</Badge>
            <Badge color="danger">Danger</Badge>
            <Badge color="info">Info</Badge>
          </div>
        </Secao>

        <Secao numero="3" titulo="Input">
          <div className="grid gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2">
            <Input id="nome" label="Nome" placeholder="Seu nome" />
            <Input id="email" label="E-mail" type="email" placeholder="voce@exemplo.com" hint="Nunca compartilhamos seu e-mail." />
          </div>
        </Secao>

        <Secao numero="4" titulo="Card (refatorado com Tailwind)">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

        <Secao numero="5" titulo="Alert · success, error e warning (desafio)">
          <div className="space-y-3">
            <Alert variant="success" title="Tudo certo">Cadastro salvo com sucesso.</Alert>
            <Alert variant="error" title="Algo deu errado">Não foi possível conectar ao servidor.</Alert>
            <Alert variant="warning" title="Atenção">Sua sessão expira em 5 minutos.</Alert>
          </div>
        </Secao>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Entrega 2 · Interfaces Dinâmicas e Reativas
      </footer>
    </div>
  )
}

export default App
