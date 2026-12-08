export const ESTADOS = [
  ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'], ['BA', 'Bahia'],
  ['CE', 'Ceará'], ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'], ['GO', 'Goiás'],
  ['MA', 'Maranhão'], ['MT', 'Mato Grosso'], ['MS', 'Mato Grosso do Sul'], ['MG', 'Minas Gerais'],
  ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'], ['PE', 'Pernambuco'], ['PI', 'Piauí'],
  ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'], ['RS', 'Rio Grande do Sul'],
  ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'], ['SP', 'São Paulo'],
  ['SE', 'Sergipe'], ['TO', 'Tocantins'],
]

export const SIGLAS = new Set(ESTADOS.map(([sigla]) => sigla))
export const UF_PADRAO = 'PI'

export const nomeDoEstado = (sigla) => ESTADOS.find(([s]) => s === sigla)?.[1] ?? sigla

// "do Piauí", "da Bahia", "de São Paulo": cada estado pede uma preposição.
const COM_DA = new Set(['BA', 'PB'])
const COM_DE = new Set(['AL', 'GO', 'MG', 'PE', 'RO', 'RR', 'SC', 'SP', 'SE'])
export function doEstado(sigla) {
  const prep = COM_DA.has(sigla) ? 'da' : COM_DE.has(sigla) ? 'de' : 'do'
  return `${prep} ${nomeDoEstado(sigla)}`
}

// A legislatura atual (57ª) começou em 2023.
export const ANO_ATUAL = new Date().getFullYear()
export const ANOS = Array.from({ length: ANO_ATUAL - 2022 }, (_, i) => ANO_ATUAL - i)
