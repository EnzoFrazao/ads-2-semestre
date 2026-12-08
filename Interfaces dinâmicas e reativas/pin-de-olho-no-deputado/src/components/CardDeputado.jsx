import { Link } from 'react-router-dom'
import BotaoAcompanhar from './BotaoAcompanhar'
import Foto from './Foto'

export default function CardDeputado({ deputado }) {
  return (
    <li className="flex animate-fade-up items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-emerald-400">
      <Link to={`/deputado/${deputado.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <Foto src={deputado.foto} nome={deputado.nome} />
        <span className="min-w-0">
          <span className="block truncate font-semibold text-slate-900">{deputado.nome}</span>
          <span className="text-sm text-slate-500">
            {deputado.partido} · {deputado.uf}
          </span>
        </span>
      </Link>
      <BotaoAcompanhar deputado={deputado} compacto />
    </li>
  )
}
