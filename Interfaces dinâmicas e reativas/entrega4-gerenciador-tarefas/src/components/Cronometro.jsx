import { useEffect, useState } from 'react'

function formatar(segundos) {
  const m = String(Math.floor(segundos / 60)).padStart(2, '0')
  const s = String(segundos % 60).padStart(2, '0')
  return `${m}:${s}`
}

// Parte 3 (desafio): setInterval dentro de useEffect, com cleanup.
function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      // Forma funcional: usa o valor mais recente, sem depender de `segundos` nas dependências.
      setSegundos((atual) => atual + 1)
    }, 1000)

    // Cleanup: roda quando o componente sai da tela. Sem isto o timer continuaria
    // vivo depois do unmount (vazamento de memória) e, no StrictMode, ficaria duplicado.
    return () => clearInterval(id)
  }, [])

  return (
    <p className="flex items-center gap-2 text-sm text-slate-500">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      Página aberta há <span className="font-mono font-semibold text-slate-700">{formatar(segundos)}</span>
    </p>
  )
}

export default Cronometro
