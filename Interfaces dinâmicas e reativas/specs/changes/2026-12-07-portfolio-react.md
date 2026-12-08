---
id: CHG-20261207-portfolio-react
status: implemented
date: 2026-12-07
affected_capabilities: core
---

# Portfólio pessoal em React

## Problema e contexto

- O portfólio foi prototipado no Figma Make (`Design de Experiência e Prototipação/entrega3-portfolio/`).
- Agora ele vira uma entrega de **Interfaces dinâmicas e reativas**: o professor avalia o portfólio
  funcionando e a organização do projeto React.
- Não há enunciado: os requisitos abaixo foram combinados com o aluno.
- O código do Figma Make não serve de base: TypeScript, Tailwind 4, um único `App.tsx` de 654 linhas,
  estilos inline e hover via `onMouseEnter`. Ele é a referência **visual e de conteúdo**.

## Resultado esperado

Uma página única, fiel ao visual do Figma (estética terminal/neon, fundo escuro), escrita só com o que o
semestre ensinou, organizada em pastas de projeto React e publicada no GitHub Pages.

## Escopo

- Seções do Figma: navbar, hero com terminal, habilidades, projetos, experiência, contato, rodapé.
- Novidades: filtro de projetos por stack, modal de detalhe do projeto, seção "Atividade recente" com a
  API do GitHub, formulário de contato com validação.
- Publicação no GitHub Pages pelo workflow existente do repositório.
- README de entrega.

## Não escopo

- React Router e várias páginas (decisão do aluno: uma página só).
- Tema claro e Context API (o Figma só tem o tema escuro; desenhar outro tema é trabalho de design).
- TypeScript e Tailwind 4 (fora do conteúdo do curso).
- Backend, envio real de e-mail e token da API do GitHub.
- Foto do aluno (decisão do aluno).
- Testes automatizados de componentes (ver Estratégia de testes).

## Alternativas e decisão

| Tema | Opções | Decisão |
|---|---|---|
| Telas | (A) Home com rolagem + rotas `/projetos`, `/projetos/:id`; (B) várias páginas; (C) página única | **C**, escolha do aluno: "só tem que ver o portfólio funcionando" |
| Detalhe do projeto | Rota com `useParams`; modal com `useState`; link direto ao GitHub | **Modal**: cumpre o requisito pendente do Figma sem rotas |
| Consumo de API | API do GitHub; JSON local via `fetch`; nenhuma | **API do GitHub**, pequena: cobre o Entregável 6 com dados reais, custo zero |
| Tema | Context + `localStorage`; nenhum | **Nenhum** |
| Deploy | Netlify; GitHub Pages | **GitHub Pages**, escolha do aluno; sem rotas, não precisa de fallback de SPA |
| Linguagem e CSS | Manter TS + Tailwind 4; JSX + Tailwind 3.4 | **JSX + Tailwind 3.4**, iguais às 8 entregas e ao Entregável 2 (`content` no config) |

## Solução e fluxo

### Stack

- Vite 8, React 19, JSX, Tailwind CSS 3.4 (`tailwind.config.js` + `postcss.config.js`), `oxlint`.
- Fontes do Figma autohospedadas com `@fontsource` (Orbitron, Inter, JetBrains Mono), importadas em
  `main.jsx`, empacotadas pelo Vite.
- Tokens do Figma no `tailwind.config.js` (`theme.extend`): cores `neon #00ff87`, `cyan #00d4ff`,
  `void #05050f`, `surface #0d0d1a`, `card #111128`, `borda #1e1e40`, `muted #3a3a6a`, `fg #e8e8ff`,
  `fg-dim #8888bb`; famílias `display`, `body`, `mono`; animações `float`, `blink`, `glitch`, `fade-up`.

### Pastas

```
Interfaces dinâmicas e reativas/portfolio-react/
├─ public/            favicon.svg
├─ src/
│  ├─ assets/         logo.svg (importado pelos componentes)
│  ├─ components/
│  │  ├─ ui/          Button, Badge, SkillBar, ProjectCard, RepoCard, Modal, Estados, TituloSecao
│  │  └─ sections/    Navbar, Hero, Habilidades, Projetos, AtividadeRecente, Experiencia, Contato, Footer
│  ├─ data/           skills.js, projetos.js, experiencia.js, links.js
│  ├─ hooks/          useInView.js, useSecaoAtiva.js, useRepositorios.js
│  ├─ lib/            cores.js, validacao.js, filtros.js (+ testes *.test.js)
│  ├─ services/       github.js
│  ├─ App.jsx         só compõe as seções
│  ├─ index.css       diretivas do Tailwind, grade de fundo, scrollbar, reduced-motion
│  └─ main.jsx
├─ index.html, package.json, vite.config.js, tailwind.config.js, postcss.config.js, .oxlintrc.json
└─ README.md
```

### Conteúdo do semestre → onde aparece

| Conteúdo (fonte) | Implementação |
|---|---|
| Componentes, JSX, `import`/`export` (Aula 1, Ent. 1) | Uma seção por componente; `App.jsx` só compõe |
| Props, `children`, spread de props (Aula 2, Ent. 1–2) | `TituloSecao` (número + título + `children`), `Modal` com `children` |
| Listas com `map` e `key` (Ent. 1) | Skills, projetos, experiência, tags e repositórios vêm de `data/` ou da API |
| Variações por props (Ent. 2) | `Button` (`primario`, `contorno`, `fantasma`) e `Badge` |
| Classes dinâmicas não funcionam no Tailwind (Aula 2) | `lib/cores.js`: objeto `cor → classes literais` (borda, texto, brilho) usado por card, tag e timeline |
| Modificadores `hover:`, `md:`, `lg:` (Scrimba M2) | Hover dos botões e cards por classe, sem `onMouseEnter`; grade 1 → 2 → 3 colunas |
| Eventos e `useState` (Aula 3, Ent. 3) | Menu mobile, filtro, modal, formulário |
| Formulário controlado e validação (Ent. 3) | `Contato`: nome, e-mail e mensagem com erros por campo |
| Lifting state up (Ent. 4) | `Projetos` guarda `filtro` e `projetoAberto`; filhos recebem valor e callback |
| `useEffect` + cleanup (Ent. 4 e 6) | `useInView` (observer), `useSecaoAtiva` (observer + scroll), glitch com `setInterval`, `Modal` fecha com Esc, `useRepositorios` com `AbortController` |
| Hooks próprios e pasta `hooks/` (Ent. 7) | Os três hooks acima |
| `fetch` com 4 estados (Ent. 6) | `AtividadeRecente`: carregando (esqueleto), erro (com "tentar de novo"), vazio, sucesso |
| Pasta `services/` (Ent. 7) | `services/github.js` isola a URL e o tratamento de `response.ok` |
| Ativos importados (Coursera M3) | Fontes via `@fontsource`; logo `<EF />` em `src/assets/logo.svg`, importado na Navbar e no rodapé (sem foto, decisão do aluno) |
| Build e deploy (Ent. 8) | GitHub Pages pelo workflow do repositório |

### Comportamento por seção

- **Navbar:** fixa; ganha fundo e blur após 60 px de rolagem; destaca a seção visível; logo `<EF />`
  volta ao topo; abaixo de `md` vira botão de menu (`useState`) que fecha ao escolher um item.
  Itens: sobre, habilidades, projetos, atividade, experiência, contato.
- **Hero (`#sobre`):** igual ao Figma: selo "disponível para projetos", nome com glitch a cada 5 s,
  subtítulo, bio, botões (ver projetos, github, linkedin), terminal falso e os dois cartões flutuantes.
- **Habilidades:** 7 barras que animam de 0 até o nível ao entrar na tela; tags de conceitos.
- **Projetos:** botões de filtro ("todos" + linguagens/tecnologias presentes em `projetos.js`); grade dos
  6 projetos; clicar no card abre o modal com descrição longa, stack, tag e botão "ver no GitHub".
  O modal fecha no X, no fundo e com Esc; trava a rolagem do `body` enquanto aberto; mantém o Tab
  dentro dele e devolve o foco ao card ao fechar.
- **Atividade recente (nova):** os 6 repositórios públicos atualizados por último (sem forks), com nome,
  descrição, linguagem, estrelas e data em pt-BR; cada card abre o repositório.
- **Experiência:** timeline vertical com as 4 entradas do currículo (2 experiências e 2 cursos).
- **Contato:** título e texto do Figma + formulário. Ao enviar válido, abre o cliente de e-mail com
  `mailto:` (assunto e corpo preenchidos) e mostra mensagem de sucesso; links de LinkedIn, GitHub,
  Instagram e e-mail embaixo.
- **Rodapé:** "© 2026 Enzo Frazão Vencio" e "feito com React + Tailwind".

## Interfaces e dados afetados

- `GET https://api.github.com/users/EnzoFrazao/repos?sort=pushed&per_page=12` (pública, sem token).
  O serviço descarta forks, fica com 6 e devolve `{ id, nome, descricao, linguagem, estrelas,
  atualizadoEm, url }`.
- `data/projetos.js`: `{ id, nome, tag, descricao, descricaoLonga, stack[], cor, icone, link, demo, fechado }`.
  O conteúdo segue o currículo e o README do perfil do GitHub (decisão do aluno em 2026-12-08: os
  dados do Figma estavam desatualizados e 3 links davam 404). Projeto sem repositório público tem
  `link: null` e `fechado: true`.
- Validação (`lib/validacao.js`): nome obrigatório; e-mail com formato `algo@algo.algo`; mensagem com
  pelo menos 10 caracteres. Devolve um objeto `{ campo: mensagem }`.

## Falhas, segurança e compatibilidade

- API fora do ar ou limite de 60 chamadas/hora por IP excedido (HTTP 403): estado de erro na seção, com
  "tentar de novo"; o resto da página não depende dela.
- Sem token no front-end (ficaria público no bundle).
- Links externos com `target="_blank"` e `rel="noopener noreferrer"`.
- `prefers-reduced-motion`: desliga glitch, flutuação e animação das barras (mostra o valor final).
- Acessibilidade: botões reais (não `div` clicável), `aria-label` no menu e no X do modal, foco visível.

## Publicação

- Build com `--base=/ads-2-semestre/portfolio/`, copiado para `atividade-ci-cd/dist/portfolio` no
  workflow `.github/workflows/ci-cd.yml`. O caminho da pasta entra no gatilho `paths`.
- URL: `https://enzofrazao.github.io/ads-2-semestre/portfolio/`.
- O push ou merge na `main` publica o site inteiro (painel de CI/CD, pizza-hut, OxyCantina e portfólio
  juntos): pedir confirmação antes desse passo.

## Estratégia de testes

- Gates: `npm test`, `npm run build` e `npm run lint` sem erro nem aviso; o workflow roda os três.
- Conferência manual no build de produção (`npm run preview`), em 1280 px e 390 px: todas as seções,
  menu mobile, filtro, modal (X, fundo, Esc), validação do formulário, barras animando, seção ativa
  na navbar e os estados da API (sucesso; erro com a rede bloqueada no DevTools).
- Depois do deploy: a URL do Pages carrega e a seção de atividade traz os repositórios.
- Funções puras de `lib/` e o mapeamento de `services/github.js` têm testes com `node --test` (sem
  dependência nova, mesmo padrão do `pin-de-olho-no-deputado`); componentes não têm teste automatizado.

## Critérios de aceite

1. A página reproduz as seções e o visual do Figma em desktop e mobile.
2. Nenhum estilo inline nem `onMouseEnter` para hover; tudo por classe do Tailwind.
3. Pastas `components/ui`, `components/sections`, `data`, `hooks`, `lib`, `services`, `assets`.
4. Filtro, modal, menu mobile e formulário funcionam como descrito.
5. A seção de atividade mostra os 4 estados.
6. Build e lint limpos; publicado no GitHub Pages.
7. README com prints (desktop e mobile), tecnologias, como rodar, link do deploy e a tabela
   "conteúdo do semestre → onde está".

## Consolidação na memória viva

- `capabilities/core.md`: linha do portfólio na tabela de critérios e no estado atual.
- `system.md`: nova pasta, stack, integração com a API do GitHub e deploy no Pages.
- `testing.md`: conferência manual do portfólio.
- `history.md`: marco da entrega.
- Raiz do repositório: linha do portfólio React no `README.md`.
