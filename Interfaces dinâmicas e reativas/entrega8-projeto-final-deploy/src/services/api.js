// Camada de serviço: é o único lugar que conhece a URL e o formato da PokéAPI.
// As páginas chamam estas funções e recebem dados já no formato que a interface usa.
const BASE_URL = 'https://pokeapi.co/api/v2'

export class NaoEncontradoError extends Error {
  constructor(termo) {
    super(`Nenhum Pokémon encontrado para "${termo}".`)
    this.name = 'NaoEncontradoError'
  }
}

async function requisitar(caminho, { signal } = {}) {
  const resposta = await fetch(`${BASE_URL}${caminho}`, { signal })
  // fetch só rejeita em falha de rede; 404/500 chegam como resposta, então checamos response.ok.
  if (resposta.status === 404) throw new NaoEncontradoError(caminho.split('/').pop())
  if (!resposta.ok) throw new Error(`A PokéAPI respondeu com erro HTTP ${resposta.status}.`)
  return resposta.json()
}

export function urlImagem(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

// A listagem devolve só { name, url }. O id vem do final da URL (".../pokemon/25/").
export async function listarPokemons({ limite = 20, deslocamento = 0, signal } = {}) {
  const dados = await requisitar(`/pokemon?limit=${limite}&offset=${deslocamento}`, { signal })
  return {
    total: dados.count,
    itens: dados.results.map((p) => {
      const id = Number(p.url.split('/').filter(Boolean).pop())
      return { id, nome: p.name, imagem: urlImagem(id) }
    }),
  }
}

export async function buscarPokemon(termo, { signal } = {}) {
  const chave = encodeURIComponent(String(termo).trim().toLowerCase())
  const dados = await requisitar(`/pokemon/${chave}`, { signal })
  return {
    id: dados.id,
    nome: dados.name,
    imagem: urlImagem(dados.id),
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10,
    peso: dados.weight / 10,
    habilidades: dados.abilities.map((a) => a.ability.name.replace('-', ' ')),
    stats: dados.stats.map((s) => ({ nome: s.stat.name.replace('-', ' '), valor: s.base_stat })),
  }
}
