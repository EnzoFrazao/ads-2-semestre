import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { FavoritesProvider } from './contexts/FavoritesProvider'
import { ThemeProvider } from './contexts/ThemeProvider'
import Detalhes from './pages/Detalhes'
import Favoritos from './pages/Favoritos'
import Home from './pages/Home'
import NaoEncontrada from './pages/NaoEncontrada'
import Pokemons from './pages/Pokemons'
import Sobre from './pages/Sobre'

function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/pokemons" element={<Pokemons />} />
            <Route path="/pokemon/:nome" element={<Detalhes />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </FavoritesProvider>
    </ThemeProvider>
  )
}

export default App
