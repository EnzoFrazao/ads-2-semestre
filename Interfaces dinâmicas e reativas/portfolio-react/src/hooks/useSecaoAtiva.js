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
      { threshold: 0.4 },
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
