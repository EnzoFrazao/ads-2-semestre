import { createContext } from 'react'

// Só o objeto de contexto fica aqui. O componente ThemeProvider mora em outro arquivo
// (os arquivos de componente devem exportar apenas componentes, por causa do Fast Refresh).
export const ThemeContext = createContext(null)
