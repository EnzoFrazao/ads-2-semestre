import { useEffect, useState } from 'react'

// Devolve o id da seção que está visível, para destacar o item no menu.
export function useSecaoAtiva(ids) {
  const [ativa, setAtiva] = useState(ids[0])
  const chave = ids.join(',')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setAtiva(entrada.target.id)
        })
      },
      // Faixa fina no meio da tela: a seção que cruza essa faixa é a ativa.
      // (Com um limite de visibilidade, o menu travava quando a altura da página mudava.)
      { rootMargin: '-45% 0px -54% 0px' },
    )
    chave.split(',').forEach((id) => {
      const secao = document.getElementById(id)
      if (secao) observer.observe(secao)
    })

    // Cleanup: para de observar as seções.
    return () => observer.disconnect()
  }, [chave])

  return ativa
}
