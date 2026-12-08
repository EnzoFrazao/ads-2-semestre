import { useCallback, useState } from 'react'
import { useCarregar } from '../hooks/useCarregar'
import { diferencaDaMedia, formatarPercentual, formatarReais, mediaDosTotais } from '../lib/despesas'
import { doEstado } from '../lib/estados'
import { totaisDoEstado } from '../services/camara'
import { Erro } from './Situacao'

// Compara o total do deputado com a média dos deputados do mesmo estado no mesmo ano.
// Só busca quando a pessoa pede, porque são várias requisições (uma por deputado).
export default function ComparacaoEstado({ deputadoId, uf, ano, total }) {
  const [pedido, setPedido] = useState(null)
  const [progresso, setProgresso] = useState({ feitos: 0, total: 0 })

  const chave = pedido === `${uf}-${ano}` ? pedido : null
  const carregar = useCallback(
    (signal) => totaisDoEstado(uf, ano, signal, (feitos, totalDeDeputados) => setProgresso({ feitos, total: totalDeDeputados })),
    [uf, ano],
  )
  const { carregando, dados, erro, tentarDeNovo } = useCarregar(chave, carregar)

  if (!chave) {
    return (
      <div>
        <p className="text-sm text-slate-600">
          Veja se o gasto está acima ou abaixo da média dos deputados {doEstado(uf)} em {ano}.
        </p>
        <button
          type="button"
          onClick={() => {
            setProgresso({ feitos: 0, total: 0 })
            setPedido(`${uf}-${ano}`)
          }}
          className="mt-3 rounded-lg bg-tinta px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Comparar com o estado
        </button>
      </div>
    )
  }

  if (carregando) {
    const parte = progresso.total ? progresso.feitos / progresso.total : 0
    return (
      <div role="status">
        <p className="text-sm text-slate-600">
          Somando os gastos dos deputados {doEstado(uf)}… {progresso.total ? `${progresso.feitos} de ${progresso.total}` : ''}
        </p>
        <div className="mt-2 h-2 rounded-full bg-slate-100">
          <div className="h-2 rounded-full bg-emerald-500 transition-all" style={{ width: `${parte * 100}%` }} />
        </div>
      </div>
    )
  }

  if (erro) return <Erro mensagem={erro} aoTentar={tentarDeNovo} />

  const outros = dados.filter((d) => d.id !== deputadoId)
  const comGasto = outros.filter((d) => d.total > 0)
  const media = mediaDosTotais(comGasto.map((d) => d.total))
  const diferenca = diferencaDaMedia(total, media)
  const ranking = [...dados].sort((a, b) => b.total - a.total)
  const posicao = ranking.findIndex((d) => d.id === deputadoId) + 1

  if (diferenca === null) return <p className="text-sm text-slate-600">Não há outros deputados com gastos em {ano} para comparar.</p>

  const acima = diferenca > 0
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Média dos outros {comGasto.length} deputados {doEstado(uf)}: <strong className="text-slate-900">{formatarReais(media)}</strong>
      </p>
      <p className={`rounded-xl px-4 py-3 text-lg font-bold ${acima ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}`}>
        {formatarPercentual(Math.abs(diferenca))} {acima ? 'acima' : 'abaixo'} da média
      </p>
      {posicao > 0 && (
        <p className="text-sm text-slate-600">
          É o {posicao}º que mais gastou entre {ranking.length} deputados do estado.
        </p>
      )}
    </div>
  )
}
