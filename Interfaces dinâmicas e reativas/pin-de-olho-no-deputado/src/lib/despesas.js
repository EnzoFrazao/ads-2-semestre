// Funções puras: recebem as despesas da API e devolvem números prontos para a tela.
// Não fazem fetch nem mexem em estado, por isso dá para testar com node:test.

export const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

// Valor que conta para a cota: o documento menos a glosa (parte que a Câmara não pagou).
// Um valorDocumento negativo é crédito de passagem aérea (bilhete cancelado ou remarcado)
// e entra como desconto. Não usamos valorLiquido porque a API o devolve com o sinal trocado.
export function valorDaDespesa(despesa) {
  const documento = Number(despesa.valorDocumento) || 0
  const glosa = Number(despesa.valorGlosa) || 0
  return arredondar(documento - glosa)
}

export function arredondar(valor) {
  return Math.round(valor * 100) / 100
}

// "COMBUSTÍVEIS E LUBRIFICANTES." -> "Combustíveis e lubrificantes"
export function nomeDaCategoria(tipo = '') {
  const limpo = tipo.trim().replace(/[.\s]+$/, '').replace(/\s*,\s*/g, ', ').toLowerCase()
  if (!limpo) return 'Sem categoria'
  return limpo.charAt(0).toUpperCase() + limpo.slice(1).replace(/\bsigepa\b/, 'SIGEPA')
}

function somarPor(despesas, chave) {
  const mapa = new Map()
  for (const d of despesas) {
    const k = chave(d)
    mapa.set(k, arredondar((mapa.get(k) ?? 0) + valorDaDespesa(d)))
  }
  return mapa
}

export function resumirDespesas(despesas = []) {
  const porMes = MESES.map(() => 0)
  for (const d of despesas) {
    const i = Number(d.mes) - 1
    if (i >= 0 && i < 12) porMes[i] = arredondar(porMes[i] + valorDaDespesa(d))
  }

  const total = arredondar(porMes.reduce((a, b) => a + b, 0))

  const porCategoria = [...somarPor(despesas, (d) => nomeDaCategoria(d.tipoDespesa))]
    .map(([nome, valor]) => ({ nome, valor, parte: total > 0 ? valor / total : 0 }))
    .filter((c) => c.valor !== 0)
    .sort((a, b) => b.valor - a.valor)

  const fornecedores = [...somarPor(despesas, (d) => (d.nomeFornecedor || 'Não informado').trim())]
    .map(([nome, valor]) => ({ nome, valor }))
    .filter((f) => f.valor > 0)
    .sort((a, b) => b.valor - a.valor)
    .slice(0, 5)

  const mesesComGasto = porMes.filter((v) => v !== 0).length

  return {
    total,
    quantidade: despesas.length,
    porMes,
    mesesComGasto,
    mediaMensal: mesesComGasto ? arredondar(total / mesesComGasto) : 0,
    porCategoria,
    fornecedores,
  }
}

// Média dos totais de outros deputados (ignora quem não gastou nada no ano).
export function mediaDosTotais(totais = []) {
  const validos = totais.filter((t) => Number.isFinite(t) && t > 0)
  if (!validos.length) return 0
  return arredondar(validos.reduce((a, b) => a + b, 0) / validos.length)
}

// Quanto o valor está acima (+) ou abaixo (−) da média, em fração: 0.2 = 20% acima.
export function diferencaDaMedia(valor, media) {
  if (!media) return null
  return (valor - media) / media
}

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const moedaCurta = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const formatarReais = (v) => moeda.format(v)
export const formatarReaisCurto = (v) => moedaCurta.format(v)
export const formatarPercentual = (f) => `${Math.round(f * 100)}%`
