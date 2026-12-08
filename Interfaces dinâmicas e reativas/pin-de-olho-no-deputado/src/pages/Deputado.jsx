import { useCallback, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import BotaoAcompanhar from '../components/BotaoAcompanhar'
import Cartao, { Numero } from '../components/Cartao'
import ComparacaoEstado from '../components/ComparacaoEstado'
import Foto from '../components/Foto'
import GraficoMensal from '../components/GraficoMensal'
import ListaCategorias from '../components/ListaCategorias'
import { Carregando, Erro, Vazio } from '../components/Situacao'
import { useCarregar } from '../hooks/useCarregar'
import { formatarReais, nomeDaCategoria, resumirDespesas, valorDaDespesa } from '../lib/despesas'
import { ANOS, ANO_ATUAL, doEstado, nomeDoEstado } from '../lib/estados'
import { buscarDeputado, lembrarTotal, listarDespesas } from '../services/camara'

const data = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })

export default function Deputado() {
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const ano = ANOS.includes(Number(params.get('ano'))) ? Number(params.get('ano')) : ANO_ATUAL

  // Dois efeitos independentes: trocar o ano não busca o deputado de novo.
  const carregarDeputado = useCallback((signal) => buscarDeputado(id, signal), [id])
  const perfil = useCarregar(id, carregarDeputado)

  const carregarDespesas = useCallback(
    async (signal) => {
      const despesas = await listarDespesas(id, ano, signal)
      const resumo = resumirDespesas(despesas)
      lembrarTotal(Number(id), ano, resumo.total)
      return { despesas, resumo }
    },
    [id, ano],
  )
  const gastos = useCarregar(`${id}-${ano}`, carregarDespesas)

  const ultimas = useMemo(
    () => (gastos.dados?.despesas ?? []).filter((d) => d.urlDocumento && valorDaDespesa(d) > 0).slice(0, 8),
    [gastos.dados],
  )

  if (perfil.carregando) return <Carregando texto="Buscando o deputado…" />
  if (perfil.erro) return <Erro mensagem={perfil.erro} aoTentar={perfil.tentarDeNovo} />
  if (!perfil.dados) return null

  const deputado = perfil.dados
  const resumo = gastos.dados?.resumo

  return (
    <div className="space-y-5">
      <Link to={`/?uf=${deputado.uf}`} className="text-sm font-semibold text-emerald-700 hover:underline">
        ← Deputados {doEstado(deputado.uf)}
      </Link>

      <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <Foto src={deputado.foto} nome={deputado.nome} tamanho="h-20 w-20" />
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{deputado.nome}</h1>
          <p className="text-slate-600">
            {deputado.partido} · {nomeDoEstado(deputado.uf)}
          </p>
        </div>
        <BotaoAcompanhar deputado={deputado} />
      </header>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Ano das despesas">
        <span className="text-sm font-semibold text-slate-700">Ano:</span>
        {ANOS.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setParams({ ano: String(a) }, { replace: true })}
            aria-pressed={a === ano}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${a === ano ? 'bg-tinta text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:ring-emerald-500'}`}
          >
            {a}
          </button>
        ))}
      </div>

      {gastos.carregando && <Carregando texto={`Somando as despesas de ${ano}…`} />}
      {gastos.erro && <Erro mensagem={gastos.erro} aoTentar={gastos.tentarDeNovo} />}

      {resumo && resumo.quantidade === 0 && <Vazio titulo={`Nenhuma despesa registrada em ${ano}.`}>A Câmara pode levar algumas semanas para publicar as notas.</Vazio>}

      {resumo && resumo.quantidade > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Numero rotulo={`Total em ${ano}`} valor={formatarReais(resumo.total)} detalhe={`${resumo.quantidade} despesas`} />
            <Numero rotulo="Média por mês" valor={formatarReais(resumo.mediaMensal)} detalhe={`${resumo.mesesComGasto} meses com gasto`} />
            <Numero texto className="col-span-2 sm:col-span-1" rotulo="Maior categoria" valor={resumo.porCategoria[0]?.nome ?? '—'} detalhe={resumo.porCategoria[0] && formatarReais(resumo.porCategoria[0].valor)} />
          </div>

          <Cartao titulo="Gasto por mês">
            <GraficoMensal porMes={resumo.porMes} />
          </Cartao>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Cartao titulo="Em que gastou">
              <ListaCategorias categorias={resumo.porCategoria} />
            </Cartao>
            <div className="min-w-0 space-y-5">
              <Cartao titulo="Comparação com o estado">
                <ComparacaoEstado key={`${id}-${ano}`} deputadoId={deputado.id} uf={deputado.uf} ano={ano} total={resumo.total} />
              </Cartao>
              <Cartao titulo="Quem mais recebeu">
                <ol className="space-y-2 text-sm">
                  {resumo.fornecedores.map((f, i) => (
                    <li key={f.nome} className="flex justify-between gap-3">
                      <span className="min-w-0 truncate">
                        <span className="mr-2 font-bold text-slate-400">{i + 1}</span>
                        {f.nome}
                      </span>
                      <span className="shrink-0 tabular-nums font-semibold">{formatarReais(f.valor)}</span>
                    </li>
                  ))}
                </ol>
              </Cartao>
            </div>
          </div>

          {ultimas.length > 0 && (
            <Cartao titulo="Notas mais recentes">
              <ul className="divide-y divide-slate-100 text-sm">
                {ultimas.map((d) => (
                  <li key={`${d.codDocumento}-${d.parcela}`} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{d.nomeFornecedor}</span>
                      <span className="text-xs text-slate-500">
                        {d.dataDocumento ? data.format(new Date(d.dataDocumento)) : `${d.mes}/${d.ano}`} · {nomeDaCategoria(d.tipoDespesa)}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums font-semibold">{formatarReais(valorDaDespesa(d))}</span>
                      <a href={d.urlDocumento} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">
                        Ver nota
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </Cartao>
          )}
        </>
      )}
    </div>
  )
}
