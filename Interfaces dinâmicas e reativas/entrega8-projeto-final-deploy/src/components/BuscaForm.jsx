import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'

// Busca por nome ou número: leva direto para a página de detalhes do Pokémon.
function BuscaForm({ className = '' }) {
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
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
      />
      <Button type="submit" className="px-5">Buscar</Button>
    </form>
  )
}

export default BuscaForm
