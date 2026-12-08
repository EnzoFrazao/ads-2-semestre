import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { AcompanhadosProvider } from './contexts/AcompanhadosProvider'
import Acompanhando from './pages/Acompanhando'
import Deputado from './pages/Deputado'
import Inicio from './pages/Inicio'
import NaoEncontrada from './pages/NaoEncontrada'
import Sobre from './pages/Sobre'

function App() {
  return (
    <AcompanhadosProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/deputado/:id" element={<Deputado />} />
          <Route path="/acompanhando" element={<Acompanhando />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </AcompanhadosProvider>
  )
}

export default App
