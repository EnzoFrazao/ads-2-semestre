export const itens = [
  { id: 1, nome: 'Café especial', categoria: 'Bebidas', preco: 7.5, descricao: 'Grãos de altitude com notas de chocolate, moagem na hora.', emoji: '☕' },
  { id: 2, nome: 'Pão de queijo', categoria: 'Salgados', preco: 6, descricao: 'Receita mineira, crocante por fora e macio por dentro.', emoji: '🧀' },
  { id: 3, nome: 'Bolo de cenoura', categoria: 'Doces', preco: 9, descricao: 'Com cobertura de chocolate meio amargo.', emoji: '🥕' },
  { id: 4, nome: 'Suco de laranja', categoria: 'Bebidas', preco: 8, descricao: 'Espremido na hora, sem adição de açúcar.', emoji: '🍊' },
  { id: 5, nome: 'Sanduíche natural', categoria: 'Salgados', preco: 14, descricao: 'Pão integral, frango desfiado e salada.', emoji: '🥪' },
  { id: 6, nome: 'Brigadeiro', categoria: 'Doces', preco: 4.5, descricao: 'Tradicional, enrolado à mão.', emoji: '🍫' },
]

// Cor de cada categoria (nomes completos para o Tailwind enxergar as classes).
export const coresCategoria = {
  Bebidas: { selo: 'bg-sky-100 text-sky-800', fundo: 'from-sky-50 to-sky-100' },
  Salgados: { selo: 'bg-amber-100 text-amber-800', fundo: 'from-amber-50 to-amber-100' },
  Doces: { selo: 'bg-pink-100 text-pink-800', fundo: 'from-pink-50 to-pink-100' },
}

export function formatarPreco(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor)
}
