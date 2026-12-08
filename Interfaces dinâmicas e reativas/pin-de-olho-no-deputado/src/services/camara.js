// Acesso à API de Dados Abertos da Câmara dos Deputados (sem chave, com CORS liberado).
// Toda função recebe o `signal` de um AbortController para poder ser cancelada.
import { resumirDespesas } from '../lib/despesas'

const BASE = 'https://dadosabertos.camara.leg.br/api/v2'
const POR_PAGINA = 100 // máximo que a API aceita

// A Câmara limita requisições seguidas: o excesso volta como 429, sem cabeçalho de CORS,
// e o navegador o enxerga como falha de rede. Por isso há uma fila (no máximo 3 de cada vez)
// e novas tentativas com espera crescente.
const MAX_SIMULTANEAS = 3
let emAndamento = 0
const fila = []

async function vez(signal) {
  while (emAndamento >= MAX_SIMULTANEAS) {
    await new Promise((liberar) => fila.push(liberar))
    if (signal?.aborted) {
      fila.shift()?.() // passa a vez adiante antes de desistir
      signal.throwIfAborted()
    }
  }
  emAndamento++
}

function liberarVez() {
  emAndamento--
  fila.shift()?.()
}

function esperar(ms, signal) {
  return new Promise((resolver, rejeitar) => {
    const t = setTimeout(resolver, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(t)
      rejeitar(signal.reason)
    }, { once: true })
  })
}

async function buscar(caminho, signal, tentativa = 0) {
  await vez(signal)
  let resposta
  try {
    resposta = await fetch(`${BASE}${caminho}`, { signal, headers: { Accept: 'application/json' } })
  } catch (erro) {
    if (signal?.aborted || tentativa >= 3) throw erro
    resposta = null
  } finally {
    liberarVez()
  }
  // Sem resposta (rede ou limite) ou 429/5xx: espera 1 s, 2 s, 4 s e tenta de novo.
  if (!resposta || ((resposta.status === 429 || resposta.status >= 500) && tentativa < 3)) {
    await esperar(1000 * 2 ** tentativa, signal)
    return buscar(caminho, signal, tentativa + 1)
  }
  // O fetch só falha sozinho quando não há rede: 404 e 500 precisam ser conferidos aqui.
  if (!resposta.ok) {
    throw new Error(resposta.status === 404 ? 'Não encontrado na Câmara.' : `A Câmara respondeu com erro ${resposta.status}.`)
  }
  return resposta
}

const paraDeputado = (d) => ({
  id: d.id,
  nome: d.nome,
  partido: d.siglaPartido,
  uf: d.siglaUf,
  foto: d.urlFoto,
})

export async function listarDeputados(uf, signal) {
  const resposta = await buscar(`/deputados?siglaUf=${uf}&ordem=ASC&ordenarPor=nome`, signal)
  const { dados } = await resposta.json()
  return dados.map(paraDeputado)
}

// Usamos a lista filtrada por id em vez de /deputados/{id}: nos testes, o cache da Câmara
// às vezes devolvia /deputados/{id} sem o cabeçalho de CORS e o navegador bloqueava.
// idLegislatura=57 inclui quem já saiu do cargo nesta legislatura.
export async function buscarDeputado(id, signal) {
  const resposta = await buscar(`/deputados?id=${encodeURIComponent(id)}&idLegislatura=57`, signal)
  const { dados } = await resposta.json()
  if (!dados.length) throw new Error('Deputado não encontrado na legislatura atual.')
  return paraDeputado(dados[0])
}

// A API entrega no máximo 100 despesas por página. Lemos a primeira, descobrimos o total
// pelo cabeçalho x-total-count e buscamos as outras páginas em paralelo.
export async function listarDespesas(id, ano, signal) {
  const caminho = (pagina) => `/deputados/${id}/despesas?ano=${ano}&itens=${POR_PAGINA}&pagina=${pagina}&ordem=DESC&ordenarPor=dataDocumento`
  const primeira = await buscar(caminho(1), signal)
  const total = Number(primeira.headers.get('x-total-count')) || 0
  const { dados } = await primeira.json()
  const paginas = Math.ceil(total / POR_PAGINA)
  const resto = await Promise.all(
    Array.from({ length: Math.max(0, paginas - 1) }, (_, i) =>
      buscar(caminho(i + 2), signal).then((r) => r.json()).then((j) => j.dados),
    ),
  )
  return dados.concat(...resto)
}

// Guarda os totais já calculados para não repetir dezenas de requisições.
const totaisEmCache = new Map()

export async function totalDoAno(id, ano, signal) {
  const chave = `${id}-${ano}`
  if (!totaisEmCache.has(chave)) {
    const despesas = await listarDespesas(id, ano, signal)
    totaisEmCache.set(chave, resumirDespesas(despesas).total)
  }
  return totaisEmCache.get(chave)
}

export function lembrarTotal(id, ano, total) {
  totaisEmCache.set(`${id}-${ano}`, total)
}

// Calcula o total de cada deputado do estado, poucos por vez, avisando o progresso.
export async function totaisDoEstado(uf, ano, signal, aoAvancar) {
  const deputados = await listarDeputados(uf, signal)
  const totais = new Array(deputados.length)
  let feitos = 0
  let proximo = 0
  aoAvancar?.(0, deputados.length)

  async function trabalhador() {
    while (proximo < deputados.length) {
      const i = proximo++
      totais[i] = await totalDoAno(deputados[i].id, ano, signal)
      feitos++
      aoAvancar?.(feitos, deputados.length)
    }
  }

  await Promise.all(Array.from({ length: 2 }, trabalhador))
  return deputados.map((d, i) => ({ ...d, total: totais[i] }))
}
