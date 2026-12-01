// OxyCantina, parte do navegador: lê eventos, chama as funções de logica.js e atualiza a página (DOM).
// Depende de dados.js (PRODUTOS) e logica.js, carregados antes no index.html.

const CHAVE_CARRINHO = "oxycantina:carrinho";

// ===== Estado =====

let carrinho = carregarCarrinho();
const filtro = { categoria: "todos", busca: "" };

// ===== Elementos da página =====

const botoesCategorias = document.querySelector("#categorias");
const campoBusca = document.querySelector("#busca");
const listaProdutos = document.querySelector("#lista-produtos");
const avisoVazio = document.querySelector("#aviso-vazio");
const itensCarrinho = document.querySelector("#itens-carrinho");
const carrinhoVazio = document.querySelector("#carrinho-vazio");
const contador = document.querySelector("#contador");
const totalPedido = document.querySelector("#total");
const formPedido = document.querySelector("#form-pedido");
const campoNome = document.querySelector("#nome");
const campoTipo = document.querySelector("#tipo");
const blocoLocal = document.querySelector("#campo-local");
const campoLocal = document.querySelector("#local");
const mensagem = document.querySelector("#mensagem");

// ===== localStorage: guarda o carrinho para sobreviver ao recarregar =====

function carregarCarrinho() {
  let texto = null;
  try {
    texto = localStorage.getItem(CHAVE_CARRINHO);
  } catch {
    // Navegador bloqueou o armazenamento: começa com carrinho vazio.
  }
  // Descarta itens que não existem mais no cardápio.
  return detalharCarrinho(lerCarrinhoSalvo(texto), PRODUTOS).map((linha) => ({
    id: linha.produto.id,
    qtd: linha.qtd,
  }));
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  } catch {
    // Sem armazenamento: o carrinho continua funcionando só nesta visita.
  }
}

// ===== Criação de elementos (sempre com textContent, nunca innerHTML) =====

function criarTexto(tag, classe, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

function criarEmoji(produto) {
  const emoji = criarTexto("span", "cartao-emoji", produto.emoji);
  emoji.setAttribute("aria-hidden", "true");
  return emoji;
}

function criarFoto(produto) {
  const foto = document.createElement("img");
  foto.className = "cartao-foto";
  foto.src = produto.foto;
  foto.alt = ""; // decorativa: o nome do item vem logo abaixo
  foto.width = 360;
  foto.height = 270;
  foto.loading = "lazy";
  // Se a foto não carregar, mostra o emoji do item no lugar.
  foto.addEventListener("error", () => foto.replaceWith(criarEmoji(produto)));
  return foto;
}

function criarCartao(produto) {
  const cartao = document.createElement("article");
  cartao.className = "cartao";

  const foto = criarFoto(produto);

  const titulo = document.createElement("h3");
  titulo.textContent = produto.nome;

  const botao = criarTexto("button", "btn-add", "Adicionar");
  botao.type = "button";
  botao.dataset.id = produto.id;
  botao.setAttribute("aria-label", `Adicionar ${produto.nome} ao pedido`);

  cartao.append(
    foto,
    titulo,
    criarTexto("p", "cartao-descricao", produto.descricao),
    criarTexto("p", "cartao-preco", formatarPreco(produto.preco)),
    botao,
  );
  return cartao;
}

function criarBotaoQtd(texto, acao, nomeProduto, rotulo) {
  const botao = criarTexto("button", "btn-qtd", texto);
  botao.type = "button";
  botao.dataset.acao = acao;
  botao.setAttribute("aria-label", `${rotulo} ${nomeProduto}`);
  return botao;
}

function criarLinhaCarrinho(linha) {
  const item = document.createElement("li");
  item.className = "item";
  item.dataset.id = linha.produto.id;

  const controles = document.createElement("div");
  controles.className = "item-controles";
  controles.append(
    criarBotaoQtd("−", "diminuir", linha.produto.nome, "Diminuir quantidade de"),
    criarTexto("span", "item-qtd", String(linha.qtd)),
    criarBotaoQtd("+", "aumentar", linha.produto.nome, "Aumentar quantidade de"),
  );

  const remover = criarTexto("button", "btn-remover", "Remover");
  remover.type = "button";
  remover.dataset.acao = "remover";
  remover.setAttribute("aria-label", `Remover ${linha.produto.nome} do pedido`);

  item.append(
    criarTexto("span", "item-nome", linha.produto.nome),
    controles,
    criarTexto("span", "item-subtotal", formatarPreco(linha.subtotal)),
    remover,
  );
  return item;
}

// ===== Renderização: desenha a página a partir do estado =====

function renderizarProdutos() {
  const visiveis = filtrarProdutos(PRODUTOS, filtro);
  listaProdutos.replaceChildren(...visiveis.map(criarCartao));
  avisoVazio.hidden = visiveis.length > 0;
}

function renderizarCarrinho() {
  const linhas = detalharCarrinho(carrinho, PRODUTOS);
  itensCarrinho.replaceChildren(...linhas.map(criarLinhaCarrinho));
  carrinhoVazio.hidden = linhas.length > 0;
  contador.textContent = String(contarItens(linhas));
  totalPedido.textContent = formatarPreco(calcularTotal(carrinho, PRODUTOS));
  salvarCarrinho();
}

function preencherLocais() {
  const opcoes = LOCAIS_ENTREGA.map((nome) => {
    const opcao = document.createElement("option");
    opcao.value = nome;
    opcao.textContent = nome;
    return opcao;
  });
  campoLocal.append(...opcoes);
}

function atualizarCampoLocal() {
  // O local só aparece (e só é obrigatório) quando a forma é entrega.
  const entrega = campoTipo.value === "entrega";
  blocoLocal.hidden = !entrega;
  campoLocal.required = entrega;
  if (!entrega) {
    campoLocal.value = "";
  }
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo ? `mensagem ${tipo}` : "mensagem";
}

// ===== Eventos (event delegation: um listener no elemento pai) =====

botoesCategorias.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-categoria]");
  if (!botao) {
    return;
  }
  filtro.categoria = botao.dataset.categoria;
  botoesCategorias.querySelectorAll("button").forEach((outro) => {
    const ativo = outro === botao;
    outro.classList.toggle("ativo", ativo);
    outro.setAttribute("aria-pressed", String(ativo));
  });
  renderizarProdutos();
});

campoBusca.addEventListener("input", () => {
  filtro.busca = campoBusca.value;
  renderizarProdutos();
});

listaProdutos.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".btn-add");
  if (!botao) {
    return;
  }
  const produto = PRODUTOS.find((p) => p.id === botao.dataset.id);
  carrinho = adicionarAoCarrinho(carrinho, botao.dataset.id);
  renderizarCarrinho();
  mostrarMensagem(`${produto.nome} adicionado ao pedido.`, "");
});

itensCarrinho.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) {
    return;
  }
  const id = botao.closest("li").dataset.id;
  if (botao.dataset.acao === "aumentar") {
    carrinho = alterarQuantidade(carrinho, id, 1);
  } else if (botao.dataset.acao === "diminuir") {
    carrinho = alterarQuantidade(carrinho, id, -1);
  } else {
    carrinho = removerDoCarrinho(carrinho, id);
  }
  renderizarCarrinho();
  mostrarMensagem("", "");
});

campoTipo.addEventListener("change", atualizarCampoLocal);

formPedido.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const pedido = {
    nome: campoNome.value,
    carrinho,
    tipo: campoTipo.value,
    local: campoLocal.value,
    locais: LOCAIS_ENTREGA,
  };
  const validacao = validarPedido(pedido);
  if (!validacao.ok) {
    mostrarMensagem(validacao.erro, "erro");
    if (pedido.tipo === "entrega" && !LOCAIS_ENTREGA.includes(pedido.local)) {
      campoLocal.focus();
    }
    return;
  }
  const confirmacao = montarConfirmacao({
    nome: pedido.nome.trim(),
    quantidade: contarItens(carrinho),
    total: formatarPreco(calcularTotal(carrinho, PRODUTOS)),
    tipo: pedido.tipo,
    local: pedido.local,
  });

  carrinho = [];
  renderizarCarrinho();
  formPedido.reset();
  atualizarCampoLocal();
  mostrarMensagem(confirmacao, "ok");
});

// ===== Início =====

preencherLocais();
atualizarCampoLocal();
renderizarProdutos();
renderizarCarrinho();
