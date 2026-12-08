import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import CardDeputado from '../components/CardDeputado'
import { Carregando, Erro, Vazio } from '../components/Situacao'
import { useCarregar } from '../hooks/useCarregar'
import { ESTADOS, SIGLAS, UF_PADRAO, doEstado } from '../lib/estados'
import { listarDeputados } from '../services/camara'

const semAcento = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Inicio() {
  // Os filtros ficam na URL: dá para voltar, recarregar e compartilhar o link.
  const [params, setParams] = useSearchParams()
  const uf = SIGLAS.has(params.get('uf')) ? params.get('uf') : UF_PADRAO
  const busca = params.get('q') ?? ''
  const partido = params.get('partido') ?? ''

  const mudar = (campo, valor) => {
    const novos = new URLSearchParams(params)
    if (valor) novos.set(campo, valor)
    else novos.delete(campo)
    if (campo === 'uf') novos.delete('partido')
    setParams(novos, { replace: campo === 'q' })
  }

  const carregar = useCallback((signal) => listarDeputados(uf, signal), [uf])
  const { carregando, dados: deputados, erro, tentarDeNovo } = useCarregar(uf, carregar)

  const partidos = useMemo(() => [...new Set((deputados ?? []).map((d) => d.partido))].sort(), [deputados])
  const filtrados = useMemo(
    () =>
      (deputados ?? []).filter(
        (d) => (!partido || d.partido === partido) && semAcento(d.nome).includes(semAcento(busca.trim())),
      ),
    [deputados, partido, busca],
  )

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-tinta px-5 py-7 text-white sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Transparência · cota parlamentar</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Para onde vai o dinheiro do seu deputado?</h1>
        <p className="mt-3 max-w-2xl text-slate-200">
          Escolha o estado e o deputado federal para ver como ele usa a cota para o exercício da atividade parlamentar: quanto
          gastou por mês, em quê e com quem.
        </p>
      </section>

      <form className="grid grid-cols-1 gap-3 sm:grid-cols-[12rem_1fr_10rem]" onSubmit={(e) => e.preventDefault()} role="search">
        <label className="text-sm font-semibold text-slate-700">
          Estado
          <select value={uf} onChange={(e) => mudar('uf', e.target.value)} className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5">
            {ESTADOS.map(([sigla, nome]) => (
              <option key={sigla} value={sigla}>
                {nome}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Nome do deputado
          <input
            type="search"
            value={busca}
            onChange={(e) => mudar('q', e.target.value)}
            placeholder="Ex.: Maria"
            className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Partido
          <select value={partido} onChange={(e) => mudar('partido', e.target.value)} className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5">
            <option value="">Todos</option>
            {partidos.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </form>

      {carregando && <Carregando texto={`Buscando os deputados ${doEstado(uf)}…`} />}
      {erro && <Erro mensagem={erro} aoTentar={tentarDeNovo} />}
      {deputados && (
        <section aria-live="polite">
          <p className="mb-3 text-sm text-slate-600">
            {filtrados.length} de {deputados.length} deputados em exercício {doEstado(uf)}
          </p>
          {filtrados.length ? (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtrados.map((d) => (
                <CardDeputado key={d.id} deputado={d} />
              ))}
            </ul>
          ) : (
            <Vazio titulo="Nenhum deputado com esse filtro.">Tente outro nome ou limpe o partido.</Vazio>
          )}
        </section>
      )}
    </div>
  )
}
