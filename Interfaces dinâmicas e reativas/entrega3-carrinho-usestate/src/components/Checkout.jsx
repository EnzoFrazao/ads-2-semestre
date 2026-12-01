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
    `w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
      tentou && erro
        ? 'border-red-500 focus:ring-red-200'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="nome" className="mb-1 block text-sm font-medium text-slate-700">
          Nome
        </label>
        <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} className={campo(erroNome)} />
        {tentou && erroNome && <p className="mt-1 text-sm text-red-600">{erroNome}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={campo(erroEmail)}
        />
        {tentou && erroEmail && <p className="mt-1 text-sm text-red-600">{erroEmail}</p>}
      </div>
      <button
        type="submit"
        disabled={total === 0}
        className="w-full rounded-lg bg-emerald-600 py-2.5 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Finalizar compra
      </button>
    </form>
  )
}

export default Checkout
