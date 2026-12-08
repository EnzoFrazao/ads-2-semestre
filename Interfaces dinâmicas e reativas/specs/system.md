# Sistema implementado

**Última verificação:** 2026-12-07
**Referência:** `working-tree`

## Finalidade e unidade executável

Oito projetos React independentes, um por entrega, cada um numa pasta `entregaN-*/` com o próprio
`package.json`. Não há código compartilhado nem workspace: cada pasta roda sozinha.

| Pasta | Entrega | Assunto |
|---|---|---|
| `entrega1-react-componentes` | 1 (Sem. 08) | JSX, componentes, props, Fragment, listas |
| `entrega2-design-system-tailwind` | 2 (Sem. 09) | Button, Badge, Input, Card, Alert com Tailwind |
| `entrega3-carrinho-usestate` | 3 (Sem. 10) | `useState`, imutabilidade, checkout com validação |
| `entrega4-gerenciador-tarefas` | 4 (Sem. 11) | Lifting state up, `useEffect`, cleanup |
| `entrega5-react-router-spa` | 5 (Sem. 12) | React Router, `NavLink`, `Outlet`, `useParams` |
| `entrega6-consumo-api-pokeapi` | 6 (Sem. 13) | `fetch`, estados de carregando, erro e vazio |
| `entrega7-projeto-parcial` | 7 (Sem. 14) | Esqueleto do projeto final, Context API (tema) |
| `entrega8-projeto-final-deploy` | 8 (Sem. 15/16) | Projeto final completo, pronto para deploy |
| `portfolio-react` | Portfólio | Página única do portfólio do Figma, sem roteador |
| `pin-de-olho-no-deputado` | Pin TechX (slide 6) | Gastos da cota parlamentar, API da Câmara |

`pin-techx-apresentacao/` guarda o material da defesa (fala, perguntas, PDF e Word); não é código.

## Stack e entrypoints

- React 19, Vite 8, `oxlint`; entrypoint `src/main.jsx` em cada projeto.
- Tailwind CSS **3.4** (entregas 2 a 8), com `tailwind.config.js` e `postcss.config.js`. A versão 3 foi
  escolhida porque os enunciados pedem a diretiva `content` do `tailwind.config.js`.
- `react-router-dom` nas entregas 5, 7 e 8 (o portfólio não usa roteador).
- Portfólio: fontes Orbitron, Inter e JetBrains Mono (`@fontsource-variable`), tokens do Figma no
  `tailwind.config.js`, classes de cor completas em `src/lib/cores.js`, testes `node --test "src/**/*.test.js"`.
- Entrega 1 usa CSS simples (o Tailwind só entra na entrega 2).
- Fonte Inter autohospedada (`@fontsource-variable/inter`, importada em `src/main.jsx`) nas oito entregas;
  o Tailwind das entregas 2 a 8 acrescenta as animações `fade-up` e `float` e o `index.css` respeita
  `prefers-reduced-motion`.
- Cores dos tipos de Pokémon: `src/lib/tipos.js` (entregas 6 e 8), com nomes de classe literais para o
  Tailwind enxergá-los; o arquivo é gerado por script e tem variantes para o tema escuro.

## Fronteiras e fluxo

- Entregas 6, 7 e 8 chamam a PokéAPI (`https://pokeapi.co/api/v2`) direto do navegador; a chamada
  fica em `src/services/`.
- A entrega 8 evolui a 7 (mesma base, copiada): ela acrescenta detalhes, busca, paginação e favoritos.
- `pin-de-olho-no-deputado` chama a API de Dados Abertos da Câmara
  (`https://dadosabertos.camara.leg.br/api/v2`) por `src/services/camara.js`, com fila de 3 requisições
  e novas tentativas (a API responde 429 sem CORS). Mesma stack da entrega 8, sem tema escuro.

- O portfólio chama a API do GitHub (`/users/EnzoFrazao/repos`, sem token) em `src/services/github.js`;
  HTTP 403 (limite de 60/h por IP) vira mensagem de erro na seção.

## Estado, persistência e integrações

- `localStorage`: tema (`tema`) nas entregas 7 e 8; favoritos (`favoritos`) na 8; deputados acompanhados
  (`de-olho:acompanhados`) no projeto do Pin.
- Context API: `ThemeContext`/`ThemeProvider` (7 e 8), `FavoritesContext`/`FavoritesProvider` (8),
  `AcompanhadosContext`/`AcompanhadosProvider` (Pin).
- Não há backend, autenticação nem banco.

## Deploy

- A entrega 8 está publicada na Netlify (https://pokedex-ads-interfaces.netlify.app), por deploy
  manual da pasta `dist` com a Netlify CLI. Não há integração contínua: um novo deploy exige
  `npm run build` e `netlify deploy --prod --dir dist`.
- `pin-de-olho-no-deputado` está no GitHub Pages (https://enzofrazao.github.io/ads-2-semestre/de-olho-no-deputado/), publicado pelo
  `.github/workflows/ci-cd.yml` a cada push na `main` (testes, lint e build com
  `--base=/ads-2-semestre/de-olho-no-deputado/`). `github-pages-404.html` vira o `404.html` da raiz do
  site e devolve as rotas do app (`?rota=`), restauradas em `src/main.jsx`.
- O portfólio vai ao GitHub Pages em `/ads-2-semestre/portfolio/` pelo workflow `.github/workflows/ci-cd.yml`
  (`npm ci`, `test`, `lint` e `build --base=/ads-2-semestre/portfolio/`). Página única: não precisa de
  fallback de SPA.
- Fallback de SPA: `public/_redirects` (Netlify, em uso) e `vercel.json` (Vercel, alternativa; o
  Root Directory seria a pasta da entrega 8).

## Restrições e lacunas

- Entregas sem testes automatizados; o projeto do Pin testa só as funções puras (ver `testing.md`).
- `node_modules/` e `dist/` não são versionados.
