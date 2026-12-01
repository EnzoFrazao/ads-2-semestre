import { useState } from 'react'

// Parte 3 (desafio): formulário de checkout com validação simples.
// Nome vazio => borda vermelha + mensagem de erro (Tailwind condicional).
function Checkout({ total, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [tentou, setTentou] = useState(false)

  const erroNome = nome.trim() === '' ? 'Informe o seu nome.' : ''
  const erroEmail = /^\S+@\S+\.\S+$/.test(email) ? '' : 'Informe um e-mail válido.'

  function handleSubmit(evento) {
    evento.preventDefault()
    setTentou(true)
    if (erroNome || erroEmail) return
    onFinalizar({ nome: nome.trim(), email })
    setNome('')
    setEmail('')
    setTentou(false)
  }

  const campo = (erro) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 shadow-sm transition focus:outline-none focus:ring-4 ${
      tentou && erro
        ? 'border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-slate-700">
          Nome
        </label>
        <input
          id="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-invalid={tentou && Boolean(erroNome)}
          className={campo(erroNome)}
          placeholder="Como devemos te chamar?"
        />
        {tentou && erroNome && <p className="mt-1.5 text-sm font-medium text-red-600">{erroNome}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={tentou && Boolean(erroEmail)}
          className={campo(erroEmail)}
          placeholder="voce@exemplo.com"
        />
        {tentou && erroEmail && <p className="mt-1.5 text-sm font-medium text-red-600">{erroEmail}</p>}
      </div>
      <button
        type="submit"
        disabled={total === 0}
        className="w-full rounded-xl bg-emerald-600 py-3 font-bold text-white shadow-sm shadow-emerald-600/30 transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
      >
        Finalizar compra
      </button>
      {total === 0 && <p className="text-center text-xs text-slate-500">Adicione itens ao carrinho para finalizar.</p>}
    </form>
  )
}

export default Checkout
