import { useContext } from 'react'
import { FavoritesContext } from '../contexts/FavoritesContext'

export function useFavorites() {
  const contexto = useContext(FavoritesContext)
  if (!contexto) throw new Error('useFavorites precisa estar dentro de <FavoritesProvider>.')
  return contexto
}
