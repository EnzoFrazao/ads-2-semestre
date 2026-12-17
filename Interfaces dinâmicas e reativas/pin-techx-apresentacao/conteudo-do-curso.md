# Pin TechX · Interfaces dinâmicas e reativas (React): o que o curso cobre

Pesquisa feita em 07/12/2026, só leitura. Fontes:

- **Selo** (público): concluído em 11/09/2026; 4 objetivos e 20 habilidades.
- **Coursera** (logado): React Basics (Meta, 4 módulos) e Learn Tailwind CSS (Scrimba, 2 módulos): títulos
  das aulas, objetivos de cada módulo e enunciado da calculadora.
- **AVA CEUMA**: curso *FRONTEND FAIXAS AZUIS*, bloco "Desenvolvimento de Interfaces Dinâmicas e
  Reativas" (a disciplina própria, id 3055, está vazia): descrição das Aulas 1 a 3, mentoria de DevOps e
  os 8 enunciados.
- **Repositório**: `Interfaces dinâmicas e reativas/entrega1-*` a `entrega8-*`, READMEs e reflexões.

Legenda do destino: **S** = slide · **P** = pergunta da banca · **F** = fora. ⭐ = cobrado em enunciado
do AVA.

## Selo

- **Objetivos:** interfaces dinâmicas com React e Tailwind; design responsivo e utilitários; componentes
  reutilizáveis e escaláveis; dados entre componentes por props e interação por formulários.
- **Habilidades (20):** Mobile Development Tools, Responsive Web Design, Web Design and Development, HTML
  and CSS, UI Components, Dataflow, React.js, Mobile Development, Typography, Webpack, Development
  Environment, Application Development, JavaScript, Web Design, Web Development, Front-End Web
  Development, CSS, HTML, User Interface (UI), Event-Driven Programming.

## Tabela de tópicos

| Tópico | AVA | Coursera | No repositório (arquivo) | Destino |
|---|---|---|---|---|
| Por que React, declarativo × imperativo, Virtual DOM e reconciliação | Aula 1; reflexão do Entregável 1 ⭐ | M1 "Por que React?", "Visão geral" | `entrega1/README.md` (reflexão) | **S** (slide 2/3) + **P** |
| Setup com Vite, `index.html` → `main.jsx` → `App.jsx` | Aula 1; Entregável 1 parte 1 ⭐ | M1 "Estrutura do projeto", VS Code | `entrega*/src/main.jsx` | **P** |
| JSX: um elemento raiz, Fragment, `className`, `htmlFor`, `{ }`, camelCase | Aula 1 (erros comuns) ⭐ | M1 "Apresentando o JSX", "Transpilação de JSX" | `entrega1/src/App.jsx` | **S** + **P** |
| Componente: função com letra maiúscula que devolve JSX; `import`/`export default` | Aula 1; Entregável 1 ⭐ | M1 "Componentes funcionais", "Importação" | `entrega1/src/components/` | **S** |
| Props, valores padrão, spread de props, funções como props, `children` | Aula 2; Entregáveis 1 e 2 ⭐ | M1 "Adereços", "Adereços e crianças" | `entrega8/src/components/Button.jsx`, `Card.jsx` | **S** + **P** |
| Listas com `map` e `key` | Aulas 1 e 2; Entregável 1 desafio ⭐ | M1 (expressões) | `entrega1/src/components/Lista.jsx`; `entrega8/src/pages/Pokemons.jsx` | **S** + **P** |
| Renderização condicional: `&&` (pegadinha do `0`) e ternário | Aulas 2 e 3 | M3 "Renderização condicional" | `entrega8/src/pages/Pokemons.jsx` (estados) | **P** |
| Tailwind: utilitárias, escala, tipografia, cores, espaçamento | Aula 2; Entregável 2 ⭐ | Tailwind M1 (sizing, colors, padding, font, text) | `entrega2/src/components/*` | **S** |
| Responsivo mobile-first: `sm:` `md:` `lg:`, Flexbox | Aula 2; Entregável 5 (NavBar responsiva) ⭐ | Tailwind M2 (Flexbox, responsive, desktop layout) | `entrega8/src/components/Header.jsx` (`md:hidden`), grades `grid-cols-2 sm:… lg:…` | **S** + **P** |
| Modificadores `hover:`, `focus:`, `dark:` | Aula 2 | Tailwind M2 "Modifiers" | `Button.jsx`, `tailwind.config.js` (`darkMode: 'class'`) | **P** |
| Classes dinâmicas: `` `bg-${cor}-500` `` não funciona | Aula 2 diz que não funciona; **a dica do Entregável 2 sugere usar** | — | `entrega2/src/components/Alert.jsx` (objeto com nomes completos) | **P** (boa pergunta) |
| Design system: variações por props (`variant`) | Entregável 2 ⭐ | — | `Button.jsx` (`variantes`), `Alert.jsx`, `Badge.jsx` | **S** + **P** (fala única) |
| Eventos (`onClick={fn}` sem parênteses) | Aula 3 ⭐ | M2 "Tipos de eventos", "Sintaxe para manipuladores", "Eventos e erros" | `entrega3`, `BuscaForm.jsx` | **S** + **P** |
| `useState`, re-renderização, imutabilidade e spread | Aula 3; Entregável 3 ⭐ | M2 "O que é estado?", "O que são ganchos?" | `entrega3/src/App.jsx`; `FavoritesProvider.jsx` | **S** + **P** |
| Formulários controlados (`value` + `onChange`, `preventDefault`) e validação | Aula 3; Entregável 3 desafio ⭐ | M1 objetivo do curso ("usar formulários") | `entrega3/src/components/Checkout.jsx`; `BuscaForm.jsx` | **S** + **P** |
| Fluxo de dados pai → filho, lifting state up, prop drilling | Entregável 4 ⭐ | M2 "Fluxo de dados pai-filho", "Perfuração de hélices" | `entrega4/src/App.jsx` | **S** + **P** |
| Componente com e sem estado | — | M2 "Stateful vs. stateless" | `Card.jsx` (sem estado) × `BuscaForm.jsx` (com estado) | **P** |
| `useEffect`, dependências e cleanup | Entregáveis 4 e 6 ⭐ | — (não está no React Basics) | `entrega4/src/components/Cronometro.jsx`; `entrega8/src/pages/Pokemons.jsx` (`AbortController`) | **S** + **P** |
| React Router: `Routes`, `NavLink`, `Outlet`, `useParams`; SPA × multipágina | Entregável 5 ⭐ | M3 "Navegação", "A barra de navegação" | `entrega5/`; `entrega8/src/App.jsx` | **S** + **P** |
| Consumo de API: `fetch`, `async/await`, `response.ok`, 4 estados | Entregável 6 ⭐ | — (fora do React Basics) | `entrega8/src/services/api.js`, `components/Estados.jsx` | **S** + **P** |
| Arquitetura `pages` / `components` / `services` / `contexts` / `hooks` | Entregável 7 ⭐ ("arquitetura limpa") | M1 objetivo "organizar projetos escaláveis" | `entrega8/src/` | **P** (`portfolio-react/src/`: `components`, `services`, `hooks`) |
| Context API (tema) e `localStorage` | Entregável 7 desafio ⭐ | — | `ThemeProvider.jsx`, `FavoritesProvider.jsx` | **P** |
| Build, deploy e SPA fallback | Entregável 8 ⭐; mentoria DevOps (CI/CD) | — | `public/_redirects`, `vercel.json`, Netlify | **P** |
| README com prints e reflexão | Entregável 8 ⭐ | — | `entrega8/README.md` | **P** |
| Ativos: imagens importadas e pasta `assets`; bundler (Webpack) | — | M3 "O que é um ativo", "Agrupamento de ativos" | Imagens vêm por URL da PokéAPI; bundler é Vite, não Webpack | **P** |
| Áudio e vídeo em componentes | — | M3 "Criar um componente de áudio/vídeo" | Não praticado | **F** |
| Calculadora (projeto avaliado, nota 90%) | — | M4 | Feito no laboratório do Coursera; não está no repositório | **P** (se perguntarem pelo curso) |

## O que o curso cobre e eu não pratiquei no repositório

- **Áudio e vídeo** em componentes (Coursera M3).
- **Ativos importados** (`import logo from './logo.png'`): as imagens da Pokédex vêm por URL.
- **Webpack**: o curso cita; os projetos usam **Vite**. Saber dizer que os dois empacotam o código.
- **Prop drilling** como problema: o Context resolve, mas o termo deve estar pronto para a banca.

## O que pratiquei além do curso

- `useEffect` com cleanup, `AbortController`, Context API, React Router completo e consumo de API: o
  React Basics não chega lá (vem dos enunciados do AVA).
- Paginação pela URL (`useSearchParams`), tema escuro (`dark:`), esqueletos de carregamento,
  `prefers-reduced-motion`, deploy com SPA fallback.

## Achados para a defesa

- **Contradição do AVA:** a Aula 2 diz que `` `bg-${cor}-100` `` não funciona, e a dica do Entregável 2
  sugere usar template literals. O projeto segue a Aula 2 (`Alert.jsx`, `Button.jsx`). Isso dá uma boa
  resposta: o Tailwind lê o código como texto e só gera classes escritas por inteiro.
- **Sem testes automatizados.** O layout foi conferido com 1280 e 390 px de largura no navegador, não num
  celular de verdade.
- **Prazos:** o AVA mostra vencimento dos 8 entregáveis em 10/12/2026; `specs/capabilities/core.md` diz
  17/12. Conferir.
- **Não encontrado no AVA:** rubrica, critérios ou formato da defesa do Pin TechX; Ementa e Plano de Aula
  estão vazios; fóruns sem posts.

## O que ficou sem conferir

- **PDFs das Aulas 1 a 3 e da mentoria de DevOps:** li só as descrições no AVA (não abri os arquivos).
- **Questões dos questionários do Coursera:** a página do questionário abre o Código de Honra, que
  antecede uma tentativa; não cliquei. Os checkpoints do AVA não permitem revisão.
- **Ferramenta externa "Projeto Integrador"** (LTI) do curso de avisos TechX: não abri.
