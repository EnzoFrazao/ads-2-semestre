const BASE_URL = 'https://pokeapi.co/api/v2'

// Erro específico para "não existe": a UI mostra uma tela amigável em vez de uma falha genérica.
export class NaoEncontradoError extends Error {
  constructor(termo) {
    super(`Nenhum Pokémon encontrado para "${termo}".`)
    this.name = 'NaoEncontradoError'
  }
}

export async function buscarPokemon(termo, { signal } = {}) {
  const nome = termo.trim().toLowerCase()
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(nome)}`, { signal })

  // fetch só rejeita em falha de REDE. Um 404 ou 500 resolve normalmente, então checamos response.ok.
  if (resposta.status === 404) throw new NaoEncontradoError(termo)
  if (!resposta.ok) throw new Error(`A PokéAPI respondeu com erro HTTP ${resposta.status}.`)

  const dados = await resposta.json()
  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default ?? dados.sprites.front_default,
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10,
    peso: dados.weight / 10,
    stats: dados.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  }
}
