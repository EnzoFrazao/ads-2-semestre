import { useCallback, useEffect, useMemo, useState } from 'react'
import { AcompanhadosContext } from './acompanhados'

const CHAVE = 'de-olho:acompanhados'

function lerSalvos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE))
    return Array.isArray(salvo) ? salvo : []
  } catch {
    return []
  }
}

// Lista de deputados que a pessoa decidiu acompanhar, guardada no navegador.
export function AcompanhadosProvider({ children }) {
  const [acompanhados, setAcompanhados] = useState(lerSalvos)

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(acompanhados))
  }, [acompanhados])

  const estaAcompanhando = useCallback((id) => acompanhados.some((d) => d.id === id), [acompanhados])

  // Nunca altero o array: crio um novo com filter ou spread.
  const alternar = useCallback((deputado) => {
    setAcompanhados((atual) =>
      atual.some((d) => d.id === deputado.id)
        ? atual.filter((d) => d.id !== deputado.id)
        : [...atual, { id: deputado.id, nome: deputado.nome, partido: deputado.partido, uf: deputado.uf, foto: deputado.foto }],
    )
  }, [])

  const valor = useMemo(() => ({ acompanhados, estaAcompanhando, alternar }), [acompanhados, estaAcompanhando, alternar])

  return <AcompanhadosContext.Provider value={valor}>{children}</AcompanhadosContext.Provider>
}
