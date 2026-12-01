import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Detalhes from './pages/Detalhes'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import NaoEncontrada from './pages/NaoEncontrada'

// Rotas aninhadas: todas as páginas ficam dentro do Layout (rota "pai" sem path próprio de conteúdo).
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/itens" element={<Listagem />} />
        <Route path="/item/:id" element={<Detalhes />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
