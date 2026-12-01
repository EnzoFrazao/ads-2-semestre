// Dados da OxyCantina: arrays de objetos (nomes e preços fictícios).
// Cada item tem uma foto na pasta fotos/ e um emoji, usado se a foto não carregar.
const PRODUTOS = [
  { id: "cafe-expresso", nome: "Café Expresso", categoria: "cafes", preco: 6, emoji: "☕", foto: "fotos/cafe-expresso.jpg", descricao: "Curto e encorpado, direto da máquina." },
  { id: "cappuccino", nome: "Cappuccino", categoria: "cafes", preco: 9.5, emoji: "☕", foto: "fotos/cappuccino.jpg", descricao: "Espresso, leite vaporizado e espuma." },
  { id: "cafe-com-leite", nome: "Café com Leite", categoria: "cafes", preco: 8, emoji: "🥛", foto: "fotos/cafe-com-leite.jpg", descricao: "Café coado com leite quente." },
  { id: "pao-de-queijo", nome: "Pão de Queijo", categoria: "salgados", preco: 7, emoji: "🧀", foto: "fotos/pao-de-queijo.jpg", descricao: "Porção com 4 unidades, quentinha." },
  { id: "croquete", nome: "Croquete", categoria: "salgados", preco: 8.5, emoji: "🥟", foto: "fotos/croquete.jpg", descricao: "Crocante por fora, recheio cremoso." },
  { id: "misto-quente", nome: "Misto Quente", categoria: "salgados", preco: 12, emoji: "🥪", foto: "fotos/misto-quente.jpg", descricao: "Presunto e queijo no pão na chapa." },
  { id: "brownie", nome: "Brownie", categoria: "doces", preco: 10, emoji: "🍫", foto: "fotos/brownie.jpg", descricao: "Chocolate meio amargo, bem molhadinho." },
  { id: "bolo-de-cenoura", nome: "Bolo de Cenoura", categoria: "doces", preco: 9, emoji: "🥕", foto: "fotos/bolo-de-cenoura.jpg", descricao: "Fatia com cobertura cremosa." },
  { id: "cookie", nome: "Cookie", categoria: "doces", preco: 7.5, emoji: "🍪", foto: "fotos/cookie.jpg", descricao: "Gotas de chocolate e casquinha crocante." },
  { id: "suco-de-laranja", nome: "Suco de Laranja", categoria: "bebidas", preco: 9, emoji: "🍊", foto: "fotos/suco-de-laranja.jpg", descricao: "Natural, copo de 400 ml." },
  { id: "cha-gelado", nome: "Chá Gelado", categoria: "bebidas", preco: 8, emoji: "🧊", foto: "fotos/cha-gelado.jpg", descricao: "Chá preto com limão e gelo." },
  { id: "agua-mineral", nome: "Água Mineral", categoria: "bebidas", preco: 4, emoji: "💧", foto: "fotos/agua-mineral.jpg", descricao: "Sem gás, 500 ml." },
];

// A OxyCantina só entrega dentro do Oxygeni Hub: estes são os locais de entrega.
const LOCAIS_ENTREGA = ["Sala Incode", "Sala Alpha", "Casulo", "Apple Lab", "Reset"];

// No Node (testes) exporta os dados; no navegador eles já ficam disponíveis como globais.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUTOS, LOCAIS_ENTREGA };
}
