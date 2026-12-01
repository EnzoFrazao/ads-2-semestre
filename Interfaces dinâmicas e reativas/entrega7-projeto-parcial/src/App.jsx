import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { ThemeProvider } from './contexts/ThemeProvider'
import Home from './pages/Home'
import NaoEncontrada from './pages/NaoEncontrada'
import Pokemons from './pages/Pokemons'
import Sobre from './pages/Sobre'

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pokemons" element={<Pokemons />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}

export default App
