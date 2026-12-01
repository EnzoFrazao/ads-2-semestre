# Entrega 5 · React Router e SPA

App multi-página da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas** (Semana 12),
com **React Router** e **Tailwind CSS 3** responsivo.

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | `react-router-dom` instalado; `BrowserRouter` no `main.jsx`, `Routes` e `Route` no `App` | `src/main.jsx`, `src/App.jsx` |
| 2. Mini projeto | Páginas **Home**, **Listagem** e **Detalhes**. NavBar fixa no topo, responsiva (menu hambúrguer no celular), com `NavLink` destacando a rota ativa. `Layout` com `Outlet` evita repetir NavBar e rodapé | `src/pages/`, `src/components/` |
| 3. Desafio | Rota dinâmica `/item/:id`; `useParams` captura o id e a página exibe o item (e trata id inexistente) | `src/pages/Detalhes.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

## Como rodar

```bash
npm install
npm run dev
```

Em produção, um servidor estático precisa de *fallback* para o `index.html` (ver a entrega 8).

## Reflexão: HTML tradicional × SPA com React Router

**Roteamento tradicional.** Cada página é um arquivo `.html` no servidor. Clicar num link faz o
navegador pedir outro documento, **descartar a página atual** e carregar tudo de novo (HTML, CSS,
JS). Há uma tela em branco entre as páginas, e o estado da interface é perdido a cada navegação.

**SPA com React Router.** O servidor entrega **um único** `index.html` e o JavaScript é carregado
uma vez. Ao clicar num `Link`/`NavLink`, o React Router **intercepta o clique**, atualiza a URL com a
History API (`pushState`) e troca só o componente exibido, sem recarregar. A navegação é instantânea,
o estado de componentes fora da rota é preservado e partes comuns (NavBar, rodapé via `Outlet`) não
são recriadas.

**Consequências.** A URL continua refletindo a tela (`/item/3`), então dá para compartilhar e usar o
botão voltar. Em compensação, o servidor precisa devolver o `index.html` para qualquer rota (senão
`/item/3` digitado direto dá 404), e o SEO exige mais cuidado, porque o conteúdo é montado no
navegador.
