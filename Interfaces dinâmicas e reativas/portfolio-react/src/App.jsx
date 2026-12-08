import { useEffect } from 'react'
import AtividadeRecente from './components/sections/AtividadeRecente.jsx'
import Contato from './components/sections/Contato.jsx'
import Experiencia from './components/sections/Experiencia.jsx'
import Footer from './components/sections/Footer.jsx'
import Habilidades from './components/sections/Habilidades.jsx'
import Hero from './components/sections/Hero.jsx'
import Navbar from './components/sections/Navbar.jsx'
import Projetos from './components/sections/Projetos.jsx'

// O App só compõe as seções; cada uma cuida do próprio conteúdo e estado.
export default function App() {
  // Link com âncora (ex.: .../#projetos): o navegador tenta rolar antes de o React desenhar
  // as seções, então a rolagem é refeita aqui, depois da primeira renderização.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="fundo-grade relative min-h-screen overflow-x-clip">
      <FundoAmbiente />
      <Navbar />
      <main className="relative">
        <Hero />
        <Habilidades />
        <Projetos />
        <AtividadeRecente />
        <Experiencia />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}

// Manchas de luz do protótipo, atrás de todo o conteúdo.
function FundoAmbiente() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 -top-36 h-[500px] w-[500px] animate-float rounded-full bg-[radial-gradient(circle,#00ff8710_0%,transparent_70%)] blur-3xl" />
      <div className="absolute -right-24 top-[40%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,#00d4ff08_0%,transparent_70%)] blur-3xl" />
      <div className="absolute bottom-[10%] left-[30%] h-[300px] w-[300px] animate-float rounded-full bg-[radial-gradient(circle,#a855f710_0%,transparent_70%)] blur-3xl [animation-delay:4s]" />
    </div>
  )
}
