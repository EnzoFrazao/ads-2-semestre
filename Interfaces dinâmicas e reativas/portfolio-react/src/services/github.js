// Única parte do app que conhece a API do GitHub.
const USUARIO = 'EnzoFrazao'
const URL_REPOS = `https://api.github.com/users/${USUARIO}/repos?sort=pushed&per_page=12`

// Converte a resposta da API para o formato usado pelos componentes.
export function mapearRepositorios(lista) {
  return lista
    .filter((repo) => !repo.fork)
    .slice(0, 6)
    .map((repo) => ({
      id: repo.id,
      nome: repo.name,
      descricao: repo.description ?? 'Sem descrição.',
      linguagem: repo.language ?? null,
      estrelas: repo.stargazers_count,
      atualizadoEm: repo.pushed_at,
      url: repo.html_url,
    }))
}

// `fetcher` existe para os testes trocarem o fetch por uma resposta falsa.
export async function buscarRepositorios(signal, fetcher = fetch) {
  const resposta = await fetcher(URL_REPOS, { signal })
  if (resposta.status === 403) {
    throw new Error('Limite de consultas da API do GitHub atingido. Tente de novo em alguns minutos.')
  }
  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar os repositórios (HTTP ${resposta.status}).`)
  }
  return mapearRepositorios(await resposta.json())
}
