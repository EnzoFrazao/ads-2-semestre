import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

const CHAVE = 'tema'

function temaInicial() {
  const salvo = localStorage.getItem(CHAVE)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

// Context API: qualquer componente abaixo do Provider lê o tema sem receber props.
export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  // Sincroniza a classe "dark" do <html> (que o Tailwind usa) e persiste a escolha.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    localStorage.setItem(CHAVE, tema)
  }, [tema])

  function alternar() {
    setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))
  }

  return <ThemeContext.Provider value={{ tema, alternar }}>{children}</ThemeContext.Provider>
}
