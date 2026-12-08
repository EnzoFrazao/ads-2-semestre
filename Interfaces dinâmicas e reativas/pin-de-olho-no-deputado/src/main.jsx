import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter'
import './index.css'
import App from './App.jsx'

// No GitHub Pages o app fica numa subpasta (BASE_URL vem do `base` do Vite).
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

// O GitHub Pages não conhece as rotas do React: ao recarregar /deputado/123 ele serve o 404.html,
// que volta para cá com ?rota=/deputado/123. Aqui restauramos o endereço antes de desenhar.
const rota = new URLSearchParams(window.location.search).get('rota')
if (rota && rota.startsWith('/')) window.history.replaceState(null, '', base + rota)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={base || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
