import { useAcompanhados } from '../contexts/acompanhados'

export default function BotaoAcompanhar({ deputado, compacto = false }) {
  const { estaAcompanhando, alternar } = useAcompanhados()
  const ativo = estaAcompanhando(deputado.id)
  const texto = ativo ? 'Acompanhando' : 'Acompanhar'

  return (
    <button
      type="button"
      onClick={() => alternar(deputado)}
      aria-pressed={ativo}
      aria-label={compacto ? `${texto}: ${deputado.nome}` : undefined}
      className={`shrink-0 rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
        ativo ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700' : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700'
      }`}
    >
      {ativo ? '✓ ' : '+ '}
      {compacto ? (ativo ? 'Seguindo' : 'Seguir') : texto}
    </button>
  )
}
