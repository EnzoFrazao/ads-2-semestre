# Cantina Dev · cardápio com carrinho

Aplicação criada para a defesa do **Desafio dos Pins TechX** (Desenvolvimento Web: HTML, CSS e
JavaScript). Cardápio fictício com filtro, busca, carrinho e finalização de pedido. Sem frameworks
e sem dependências.

## No ar

https://enzofrazao.github.io/ads-2-semestre/cantina-dev/

Publicado pelo GitHub Pages quando a pasta muda na `main` (workflow `.github/workflows/ci-cd.yml`).

## Como rodar

- Abra `index.html` no navegador, ou
- sirva a pasta: `python -m http.server 8765` e acesse `http://127.0.0.1:8765`.

## Como testar

```powershell
npm test
```

Roda os testes das funções de `logica.js` com `node --test` (Node 22 ou superior).

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Estrutura da página (HTML5 semântico, formulário com validação nativa) |
| `style.css` | Aparência: Flexbox, Grid e `@media` (uma coluna no celular, duas a partir de 900 px) |
| `dados.js` | Array de objetos com os produtos |
| `logica.js` | Funções puras do carrinho (testadas) |
| `app.js` | Eventos e atualização da página (DOM) |
| `test/logica.test.js` | Testes automáticos da lógica |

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
| `localStorage` e JSON com `try/catch` | `carregarCarrinho`, `salvarCarrinho`, `lerCarrinhoSalvo` |
