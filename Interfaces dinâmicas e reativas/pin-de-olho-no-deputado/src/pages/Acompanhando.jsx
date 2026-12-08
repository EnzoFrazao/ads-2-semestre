import { Link } from 'react-router-dom'
import CardDeputado from '../components/CardDeputado'
import { Vazio } from '../components/Situacao'
import { useAcompanhados } from '../contexts/acompanhados'

export default function Acompanhando() {
  const { acompanhados } = useAcompanhados()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Deputados que você acompanha</h1>
      <p className="text-slate-600">A lista fica salva neste navegador.</p>
      {acompanhados.length ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {acompanhados.map((d) => (
            <CardDeputado key={d.id} deputado={d} />
          ))}
        </ul>
      ) : (
        <Vazio titulo="Você ainda não acompanha ninguém.">
          <Link to="/" className="font-semibold text-emerald-700 hover:underline">
            Escolha um estado
          </Link>{' '}
          e toque em “Seguir” no deputado.
        </Vazio>
      )}
    </div>
  )
}
