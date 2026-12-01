const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../logica.js");

const produtos = [
  { id: "pizza-margherita", nome: "Pizza Margherita", categoria: "pizzas", preco: 39.9 },
  { id: "pizza-calabresa", nome: "Pizza Calabresa", categoria: "pizzas", preco: 42 },
  { id: "x-burger", nome: "X-Burger", categoria: "lanches", preco: 24.5 },
  { id: "suco-maracuja", nome: "Suco de Maracujá", categoria: "bebidas", preco: 9.9 },
  { id: "pudim", nome: "Pudim", categoria: "sobremesas", preco: 12 },
];

const normaliza = (texto) => texto.replace(/\s/g, " ");

// ===== formatarPreco =====

test("formatarPreco mostra o valor em reais com vírgula", () => {
  assert.equal(normaliza(L.formatarPreco(39.9)), "R$ 39,90");
});

test("formatarPreco mostra zero como R$ 0,00", () => {
  assert.equal(normaliza(L.formatarPreco(0)), "R$ 0,00");
});

// ===== filtrarProdutos =====

test("filtrarProdutos com categoria 'todos' devolve tudo", () => {
  assert.equal(L.filtrarProdutos(produtos, { categoria: "todos", busca: "" }).length, 5);
});

test("filtrarProdutos filtra por categoria", () => {
  const nomes = L.filtrarProdutos(produtos, { categoria: "pizzas", busca: "" }).map((p) => p.nome);
  assert.deepEqual(nomes, ["Pizza Margherita", "Pizza Calabresa"]);
});

test("filtrarProdutos busca sem diferenciar maiúsculas e acentos", () => {
  const nomes = L.filtrarProdutos(produtos, { categoria: "todos", busca: "MARACUJA" }).map((p) => p.nome);
  assert.deepEqual(nomes, ["Suco de Maracujá"]);
});

test("filtrarProdutos combina categoria e busca", () => {
  const nomes = L.filtrarProdutos(produtos, { categoria: "pizzas", busca: "calabresa" }).map((p) => p.nome);
  assert.deepEqual(nomes, ["Pizza Calabresa"]);
});

test("filtrarProdutos ignora busca só com espaços", () => {
  assert.equal(L.filtrarProdutos(produtos, { categoria: "lanches", busca: "   " }).length, 1);
});

test("filtrarProdutos devolve lista vazia quando nada combina", () => {
  assert.deepEqual(L.filtrarProdutos(produtos, { categoria: "todos", busca: "sushi" }), []);
});

// ===== adicionarAoCarrinho =====

test("adicionarAoCarrinho cria o item com quantidade 1", () => {
  assert.deepEqual(L.adicionarAoCarrinho([], "pudim"), [{ id: "pudim", qtd: 1 }]);
});

test("adicionarAoCarrinho soma 1 quando o item já existe", () => {
  const carrinho = [{ id: "pudim", qtd: 2 }];
  assert.deepEqual(L.adicionarAoCarrinho(carrinho, "pudim"), [{ id: "pudim", qtd: 3 }]);
});

test("adicionarAoCarrinho não altera o carrinho original", () => {
  const carrinho = [{ id: "pudim", qtd: 1 }];
  L.adicionarAoCarrinho(carrinho, "pudim");
  assert.deepEqual(carrinho, [{ id: "pudim", qtd: 1 }]);
});

// ===== alterarQuantidade =====

test("alterarQuantidade aumenta a quantidade", () => {
  assert.deepEqual(L.alterarQuantidade([{ id: "pudim", qtd: 1 }], "pudim", 1), [{ id: "pudim", qtd: 2 }]);
});

test("alterarQuantidade diminui a quantidade", () => {
  assert.deepEqual(L.alterarQuantidade([{ id: "pudim", qtd: 3 }], "pudim", -1), [{ id: "pudim", qtd: 2 }]);
});

test("alterarQuantidade remove o item quando a quantidade chega a zero", () => {
  assert.deepEqual(L.alterarQuantidade([{ id: "pudim", qtd: 1 }], "pudim", -1), []);
});

test("alterarQuantidade não altera o carrinho original", () => {
  const carrinho = [{ id: "pudim", qtd: 2 }];
  L.alterarQuantidade(carrinho, "pudim", 1);
  assert.deepEqual(carrinho, [{ id: "pudim", qtd: 2 }]);
});

// ===== removerDoCarrinho =====

test("removerDoCarrinho tira só o item indicado", () => {
  const carrinho = [{ id: "pudim", qtd: 2 }, { id: "x-burger", qtd: 1 }];
  assert.deepEqual(L.removerDoCarrinho(carrinho, "pudim"), [{ id: "x-burger", qtd: 1 }]);
});

// ===== detalharCarrinho =====

test("detalharCarrinho junta produto, quantidade e subtotal", () => {
  const detalhes = L.detalharCarrinho([{ id: "x-burger", qtd: 2 }], produtos);
  assert.equal(detalhes.length, 1);
  assert.equal(detalhes[0].produto.nome, "X-Burger");
  assert.equal(detalhes[0].qtd, 2);
  assert.equal(detalhes[0].subtotal, 49);
});

test("detalharCarrinho ignora ids que não existem no cardápio", () => {
  assert.deepEqual(L.detalharCarrinho([{ id: "inexistente", qtd: 1 }], produtos), []);
});

// ===== calcularTotal =====

test("calcularTotal soma os subtotais sem erro de ponto flutuante", () => {
  assert.equal(L.calcularTotal([{ id: "pizza-margherita", qtd: 3 }], produtos), 119.7);
});

test("calcularTotal soma itens diferentes", () => {
  const carrinho = [{ id: "x-burger", qtd: 2 }, { id: "pudim", qtd: 1 }];
  assert.equal(L.calcularTotal(carrinho, produtos), 61);
});

test("calcularTotal de carrinho vazio é zero", () => {
  assert.equal(L.calcularTotal([], produtos), 0);
});

test("calcularTotal ignora ids que não existem no cardápio", () => {
  assert.equal(L.calcularTotal([{ id: "inexistente", qtd: 5 }], produtos), 0);
});

// ===== contarItens =====

test("contarItens soma as quantidades", () => {
  assert.equal(L.contarItens([{ id: "a", qtd: 2 }, { id: "b", qtd: 3 }]), 5);
});

test("contarItens de carrinho vazio é zero", () => {
  assert.equal(L.contarItens([]), 0);
});

// ===== lerCarrinhoSalvo =====

test("lerCarrinhoSalvo recupera um carrinho válido", () => {
  const texto = JSON.stringify([{ id: "pudim", qtd: 2 }]);
  assert.deepEqual(L.lerCarrinhoSalvo(texto), [{ id: "pudim", qtd: 2 }]);
});

test("lerCarrinhoSalvo devolve lista vazia para JSON quebrado", () => {
  assert.deepEqual(L.lerCarrinhoSalvo("{isso não é json"), []);
});

test("lerCarrinhoSalvo devolve lista vazia quando não há nada salvo", () => {
  assert.deepEqual(L.lerCarrinhoSalvo(null), []);
});

test("lerCarrinhoSalvo devolve lista vazia quando o JSON não é uma lista", () => {
  assert.deepEqual(L.lerCarrinhoSalvo('{"id":"pudim","qtd":1}'), []);
});

test("lerCarrinhoSalvo descarta itens inválidos", () => {
  const texto = JSON.stringify([
    { id: "pudim", qtd: 2 },
    { id: "x-burger", qtd: 0 },
    { id: "suco-maracuja", qtd: -1 },
    { id: "pizza-calabresa", qtd: 1.5 },
    { qtd: 1 },
    null,
  ]);
  assert.deepEqual(L.lerCarrinhoSalvo(texto), [{ id: "pudim", qtd: 2 }]);
});

// ===== validarPedido =====

test("validarPedido recusa carrinho vazio", () => {
  assert.deepEqual(L.validarPedido({ nome: "Enzo", carrinho: [] }), {
    ok: false,
    erro: "Seu carrinho está vazio.",
  });
});

test("validarPedido recusa nome curto", () => {
  assert.deepEqual(L.validarPedido({ nome: " Al ", carrinho: [{ id: "pudim", qtd: 1 }] }), {
    ok: false,
    erro: "Informe seu nome (mínimo 3 letras).",
  });
});

test("validarPedido aceita nome e carrinho válidos", () => {
  assert.deepEqual(L.validarPedido({ nome: "Enzo", carrinho: [{ id: "pudim", qtd: 1 }] }), { ok: true });
});
