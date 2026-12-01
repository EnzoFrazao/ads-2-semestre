// Lógica do cardápio: funções puras, sem acesso à página.
// Cada função recebe dados e devolve dados novos, sem alterar os originais.
// Por isso dá para testar no Node (npm test) e usar no navegador (index.html).

function arredondar(valor) {
  // Evita erros de ponto flutuante: 3 * 39.9 = 119.69999999999999
  return Math.round(valor * 100) / 100;
}

function formatarPreco(valor) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);
}

function normalizarTexto(texto) {
  // Tira acentos e maiúsculas: "Maracujá" vira "maracuja"
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function filtrarProdutos(produtos, { categoria, busca }) {
  const termo = normalizarTexto(busca);
  return produtos.filter((produto) => {
    const categoriaOk = categoria === "todos" || produto.categoria === categoria;
    const buscaOk = normalizarTexto(produto.nome).includes(termo);
    return categoriaOk && buscaOk;
  });
}

function adicionarAoCarrinho(carrinho, id) {
  const jaExiste = carrinho.some((item) => item.id === id);
  if (!jaExiste) {
    return [...carrinho, { id, qtd: 1 }];
  }
  return carrinho.map((item) => (item.id === id ? { ...item, qtd: item.qtd + 1 } : item));
}

function alterarQuantidade(carrinho, id, delta) {
  return carrinho
    .map((item) => (item.id === id ? { ...item, qtd: item.qtd + delta } : item))
    .filter((item) => item.qtd > 0);
}

function removerDoCarrinho(carrinho, id) {
  return carrinho.filter((item) => item.id !== id);
}

function detalharCarrinho(carrinho, produtos) {
  return carrinho.flatMap((item) => {
    const produto = produtos.find((p) => p.id === item.id);
    if (!produto) {
      return [];
    }
    return [{ produto, qtd: item.qtd, subtotal: arredondar(produto.preco * item.qtd) }];
  });
}

function calcularTotal(carrinho, produtos) {
  const soma = detalharCarrinho(carrinho, produtos).reduce((acumulador, linha) => acumulador + linha.subtotal, 0);
  return arredondar(soma);
}

function contarItens(carrinho) {
  return carrinho.reduce((acumulador, item) => acumulador + item.qtd, 0);
}

function lerCarrinhoSalvo(texto) {
  // O localStorage guarda texto; pode estar vazio ou corrompido.
  if (typeof texto !== "string") {
    return [];
  }
  try {
    const dados = JSON.parse(texto);
    if (!Array.isArray(dados)) {
      return [];
    }
    return dados
      .filter((item) => item && typeof item.id === "string" && Number.isInteger(item.qtd) && item.qtd > 0)
      .map((item) => ({ id: item.id, qtd: item.qtd }));
  } catch {
    return [];
  }
}

function validarPedido({ nome, carrinho, tipo = "retirada", local = "", locais = [] }) {
  if (carrinho.length === 0) {
    return { ok: false, erro: "Seu carrinho está vazio." };
  }
  if (nome.trim().length < 3) {
    return { ok: false, erro: "Informe seu nome (mínimo 3 letras)." };
  }
  // A entrega só vale para os locais do Oxygeni Hub.
  if (tipo === "entrega" && !locais.includes(local)) {
    return { ok: false, erro: "Escolha o local de entrega." };
  }
  return { ok: true };
}

function descreverEntrega(tipo, local) {
  return tipo === "entrega" ? `entrega em ${local}` : "retirada no balcão";
}

function montarConfirmacao({ nome, quantidade, total, tipo, local }) {
  return `Pedido de ${nome} confirmado: ${quantidade} item(ns), ${total}, ${descreverEntrega(tipo, local)}.`;
}

// No Node (testes) exporta as funções; no navegador elas já ficam disponíveis como globais.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    formatarPreco,
    filtrarProdutos,
    adicionarAoCarrinho,
    alterarQuantidade,
    removerDoCarrinho,
    detalharCarrinho,
    calcularTotal,
    contarItens,
    lerCarrinhoSalvo,
    validarPedido,
    descreverEntrega,
    montarConfirmacao,
  };
}
