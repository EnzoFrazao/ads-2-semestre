import { useEffect, useState } from 'react'
import logo from '../../assets/logo.svg'
import { secoes } from '../../data/links.js'
import { useSecaoAtiva } from '../../hooks/useSecaoAtiva.js'

const ids = secoes.map((secao) => secao.id)

export default function Navbar() {
  const ativa = useSecaoAtiva(ids)
  const [rolou, setRolou] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    function aoRolar() {
      setRolou(window.scrollY > 60)
    }
    window.addEventListener('scroll', aoRolar)
    // Cleanup: remove o listener quando o componente sai da tela.
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const comFundo = rolou || menuAberto

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        comFundo ? 'border-borda/40 bg-void/90 backdrop-blur-lg' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#sobre" aria-label="Voltar ao topo" onClick={() => setMenuAberto(false)}>
          <img src={logo} alt="" className="h-5" />
        </a>

        <ul className="hidden gap-8 md:flex">
          {secoes.map((secao) => (
            <li key={secao.id}>
              <a
                href={`#${secao.id}`}
                aria-current={ativa === secao.id ? 'true' : undefined}
                className={`font-mono text-xs uppercase tracking-widest transition-all duration-200 ${
                  ativa === secao.id ? 'text-neon [text-shadow:0_0_12px_#00ff87]' : 'text-fg-dim hover:text-fg'
                }`}
              >
                {secao.rotulo}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-sm border border-borda font-mono text-neon md:hidden"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          {menuAberto ? '✕' : '☰'}
        </button>
      </div>

      {menuAberto && (
        <ul id="menu-mobile" className="border-t border-borda/40 px-6 pb-4 md:hidden">
          {secoes.map((secao) => (
            <li key={secao.id}>
              <a
                href={`#${secao.id}`}
                onClick={() => setMenuAberto(false)}
                className={`block py-3 font-mono text-sm uppercase tracking-widest ${
                  ativa === secao.id ? 'text-neon' : 'text-fg-dim'
                }`}
              >
                {secao.rotulo}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
