import { createContext, useContext } from 'react'

export const AcompanhadosContext = createContext(null)

export function useAcompanhados() {
  const contexto = useContext(AcompanhadosContext)
  if (!contexto) throw new Error('useAcompanhados precisa estar dentro do AcompanhadosProvider')
  return contexto
}
