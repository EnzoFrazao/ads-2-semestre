import { useEffect, useState } from 'react'

// Vira true quando o elemento aparece na tela pela primeira vez.
export function useInView(ref, { threshold = 0.15 } = {}) {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(elemento)

    // Cleanup: para de observar quando o componente sai da tela.
    return () => observer.disconnect()
  }, [ref, threshold])

  return visivel
}
