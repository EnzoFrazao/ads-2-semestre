import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'

// Busca por nome ou número: leva direto para a página de detalhes do Pokémon.
function BuscaForm({ className = '', inputClassName = '', variant = 'primary' }) {
  const [termo, setTermo] = useState('')
  const navigate = useNavigate()

  function handleSubmit(evento) {
    evento.preventDefault()
    const limpo = termo.trim().toLowerCase()
    if (limpo === '') return
    navigate(`/pokemon/${encodeURIComponent(limpo)}`)
    setTermo('')
  }

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`} role="search">
      <input
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        placeholder="Nome ou número"
        aria-label="Buscar Pokémon por nome ou número"
        className={`min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/20 ${inputClassName}`}
      />
      <Button type="submit" variant={variant} className="px-5">Buscar</Button>
    </form>
  )
}

export default BuscaForm
