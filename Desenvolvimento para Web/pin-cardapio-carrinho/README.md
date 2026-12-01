# OxyCantina · cafeteria do Oxygeni Hub

Painel de pedidos de uma cafeteria que **só entrega dentro do Oxygeni Hub**. Criado para a defesa do
**Desafio dos Pins TechX** (Desenvolvimento Web: HTML, CSS e JavaScript). Itens e preços fictícios;
sem frameworks e sem dependências.

- Cardápio com foto, filtro por categoria (cafés, salgados, doces, bebidas) e busca.
- Carrinho com total, que sobrevive ao recarregar a página.
- Forma de receber: retirada no balcão ou **entrega**. Na entrega aparece o campo "Entregar em", com os
  locais do Hub: Sala Incode, Sala Alpha, Casulo, Apple Lab e Reset.

## No ar

https://enzofrazao.github.io/ads-2-semestre/oxycantina/

Publicado pelo GitHub Pages quando a pasta muda na `main` (workflow `.github/workflows/ci-cd.yml`).

## Como rodar

- Abra `index.html` no navegador, ou
- sirva a pasta: `python -m http.server 8765` e acesse `http://127.0.0.1:8765`.

## Como testar

```powershell
npm test
```

Roda os testes de `logica.js` e dos dados (`dados.js`) com `node --test` (Node 22 ou superior).

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Estrutura da página (HTML5 semântico, formulário com validação nativa) |
| `style.css` | Aparência: Flexbox, Grid e `@media` (uma coluna no celular, duas a partir de 900 px) |
| `dados.js` | Arrays de objetos: produtos e locais de entrega |
| `logica.js` | Funções puras do carrinho e do pedido (testadas) |
| `app.js` | Eventos e atualização da página (DOM) |
| `fotos/` | Fotos dos itens (Unsplash; veja `fotos/CREDITOS.md`) |
| `test/` | Testes automáticos da lógica e dos dados |

## Conceitos do curso aplicados

| Conceito | Onde aparece |
|---|---|
| Tags semânticas (`header`, `main`, `section`, `aside`, `footer`) | `index.html` |
| Formulário (`fieldset`, `legend`, `label`, `input required`, `select`) | `index.html` |
| Seletores, Flexbox, Grid, `@media` | `style.css` |
| Variáveis, arrays e objetos | `dados.js`, `logica.js` |
| Funções (declaração, arrow, callbacks) | `logica.js`, `app.js` |
| `filter`, `map`, `reduce` | `filtrarProdutos`, `renderizarProdutos`, `calcularTotal` |
| Decisão (`if`) e validação | `validarPedido`, `app.js` |
| DOM (`createElement`, `textContent`, `replaceChildren`) | `app.js` |
| Eventos e event delegation | `app.js` (listeners em `#categorias`, `#lista-produtos`, `#itens-carrinho`) |
| Mostrar e esconder campos conforme a escolha | `atualizarCampoLocal` em `app.js` |
| `localStorage` e JSON com `try/catch` | `carregarCarrinho`, `salvarCarrinho`, `lerCarrinhoSalvo` |
