import { useEffect, useRef } from 'react'

export default function Modal({ aberto, titulo, onFechar, children }) {
  const botaoFechar = useRef(null)

  useEffect(() => {
    if (!aberto) return

    function aoTeclar(evento) {
      if (evento.key === 'Escape') onFechar()
    }

    // Enquanto o modal está aberto, a página de trás não rola.
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', aoTeclar)
    botaoFechar.current?.focus()

    // Cleanup: devolve a rolagem e remove o listener do teclado.
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
      onClick={onFechar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        className="relative max-h-[90vh] w-full max-w-xl animate-fade-up overflow-y-auto rounded-sm border border-borda bg-surface p-6 shadow-[0_0_60px_#00ff8714] sm:p-8"
        onClick={(evento) => evento.stopPropagation()}
      >
        <button
          ref={botaoFechar}
          type="button"
          aria-label="Fechar"
          onClick={onFechar}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-sm font-mono text-fg-dim transition-colors hover:bg-borda hover:text-neon"
        >
          ✕
        </button>
        <h2 id="titulo-modal" className="mb-4 pr-10 font-display text-xl font-bold text-fg">
          {titulo}
        </h2>
        {children}
      </div>
    </div>
  )
}
