import { useEffect, useState } from 'react'
import { FavoritesContext } from './FavoritesContext'

const CHAVE = 'favoritos'

function lerFavoritos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE))
    return Array.isArray(salvo) ? salvo : []
  } catch {
    return []
  }
}

// Favoritos globais: a Listagem, os Detalhes e a página Favoritos compartilham o mesmo estado.
export function FavoritesProvider({ children }) {
  const [favoritos, setFavoritos] = useState(lerFavoritos)

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(favoritos))
  }, [favoritos])

  function ehFavorito(id) {
    return favoritos.some((f) => f.id === id)
  }

  // Imutabilidade: filter e spread criam arrays novos em vez de mutar o estado.
  function alternar(pokemon) {
    const { id, nome, imagem } = pokemon
    setFavoritos((atuais) =>
      atuais.some((f) => f.id === id) ? atuais.filter((f) => f.id !== id) : [...atuais, { id, nome, imagem }],
    )
  }

  return <FavoritesContext.Provider value={{ favoritos, ehFavorito, alternar }}>{children}</FavoritesContext.Provider>
}
