// Camada de serviço: é o único lugar que conhece a URL e o formato da PokéAPI.
// As páginas chamam estas funções e recebem dados já no formato que a interface usa.
const BASE_URL = 'https://pokeapi.co/api/v2'

async function requisitar(caminho, { signal } = {}) {
  const resposta = await fetch(`${BASE_URL}${caminho}`, { signal })
  if (!resposta.ok) {
    const erro = new Error(
      resposta.status === 404 ? 'Não encontrado.' : `A PokéAPI respondeu com erro HTTP ${resposta.status}.`,
    )
    erro.status = resposta.status
    throw erro
  }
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
