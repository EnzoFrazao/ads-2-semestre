// Botões do filtro: "todos" + tecnologias usadas em pelo menos 2 projetos.
export function opcoesDeFiltro(projetos) {
  const contagem = {}
  for (const projeto of projetos) {
    for (const tecnologia of projeto.stack) {
      contagem[tecnologia] = (contagem[tecnologia] ?? 0) + 1
    }
  }
  const repetidas = Object.keys(contagem)
    .filter((tecnologia) => contagem[tecnologia] >= 2)
    .sort((a, b) => a.localeCompare(b, 'pt-BR'))
  return ['todos', ...repetidas]
}

export function filtrarProjetos(projetos, filtro) {
  if (filtro === 'todos') return projetos
  return projetos.filter((projeto) => projeto.stack.includes(filtro))
}
