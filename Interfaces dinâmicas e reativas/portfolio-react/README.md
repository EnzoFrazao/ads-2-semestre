# Portfólio em React

Meu portfólio pessoal, prototipado no Figma e reescrito em React com o conteúdo da disciplina
**Desenvolvimento de Interfaces Dinâmicas e Reativas**. É uma página única: apresentação, habilidades,
projetos (com filtro e detalhe), atividade recente no GitHub, experiência e contato.

**No ar:** https://enzofrazao.github.io/ads-2-semestre/portfolio/

**Protótipo no Figma:** https://pic-bliss-16822046.figma.site
([entrega de UX](../../Design%20de%20Experi%C3%AAncia%20e%20Prototipa%C3%A7%C3%A3o/entrega3-portfolio/))

![Portfólio no desktop](docs/prints/desktop.png)

| Projetos com filtro | Detalhe do projeto (modal) | Atividade da API do GitHub |
|---|---|---|
| ![Grade de projetos e filtro](docs/prints/desktop-projetos.png) | ![Modal com o detalhe do SafeWork](docs/prints/desktop-modal.png) | ![Repositórios recentes vindos da API](docs/prints/desktop-atividade.png) |

| Celular | Menu no celular |
|---|---|
| <img src="docs/prints/mobile.png" width="260" alt="Portfólio no celular"> | <img src="docs/prints/mobile-menu.png" width="260" alt="Menu aberto no celular"> |

## Tecnologias

- **React 19** com JSX, criado com **Vite 8**
- **Tailwind CSS 3.4** (`tailwind.config.js` com os tokens de cor do protótipo)
- Fontes Orbitron, Inter e JetBrains Mono autohospedadas (`@fontsource-variable`)
- **API pública do GitHub** (sem chave) para a seção de atividade
- `oxlint` para o lint e `node:test` para os testes das funções puras
- Publicação no **GitHub Pages** pelo workflow [`ci-cd.yml`](../../.github/workflows/ci-cd.yml)

## Como rodar

Precisa de Node 22 ou mais novo.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm test         # validação, filtro, dados dos projetos e mapeamento da API
npm run lint     # oxlint
npm run build    # gera dist/
```

A seção "atividade recente" precisa de internet: os dados vêm da API do GitHub.

## Como está organizado

```
src/
├─ assets/              logo.svg, importado pelos componentes
├─ components/
│  ├─ ui/               peças reutilizáveis: Button, Badge, Modal, SkillBar, ProjectCard, RepoCard…
│  └─ sections/         uma seção da página por arquivo: Navbar, Hero, Projetos, Contato…
├─ data/                conteúdo fixo: habilidades, projetos, experiência e links
├─ hooks/               useInView, useSecaoAtiva, useRepositorios
├─ lib/                 funções puras (cores, validação, filtros) e seus testes
├─ services/            github.js: a única parte que conhece a API
├─ App.jsx              só compõe as seções
└─ main.jsx
```

## Conteúdo do semestre no código

| Conteúdo | Onde está |
|---|---|
| Componentes, JSX, `import`/`export` | Uma seção por arquivo em `src/components/sections/`; `App.jsx` só compõe |
| Props e `children` | `TituloSecao.jsx` (número, título e texto em `children`), `Modal.jsx` |
| Listas com `map` e `key` | `Habilidades.jsx`, `Projetos.jsx`, `Experiencia.jsx`, `AtividadeRecente.jsx` |
| Variações por props (design system) | `Button.jsx` (`primario`, `contorno`, `fantasma`) e `Badge.jsx` (`cor`) |
| Classes do Tailwind escritas por inteiro | `lib/cores.js`: `` `text-${cor}` `` não funcionaria, então cada cor tem as classes completas |
| Modificadores `hover:`, `md:`, `lg:` | Cards e botões; grade de 1 → 2 → 3 colunas; menu que vira botão abaixo de `md` |
| `useState` e eventos | Menu mobile (`Navbar.jsx`), filtro e modal (`Projetos.jsx`), formulário (`Contato.jsx`) |
| Formulário controlado e validação | `Contato.jsx` + `lib/validacao.js` (erro por campo, `preventDefault`) |
| Lifting state up | `Projetos.jsx` guarda o filtro e o projeto aberto; `FiltroStack`, `ProjectCard` e `Modal` recebem valor e callback |
| `useEffect` com cleanup | `useInView.js` e `useSecaoAtiva.js` (observers), `Hero.jsx` (`setInterval` do glitch), `Navbar.jsx` (scroll), `Modal.jsx` (Esc, Tab preso e foco devolvido), `useRepositorios.js` (`AbortController`) |
| Hooks próprios | `src/hooks/` |
| Consumo de API com 4 estados | `AtividadeRecente.jsx`: carregando (esqueleto), erro (com "tentar de novo"), vazio e sucesso |
| Camada de serviço | `services/github.js` trata `response.ok` e o limite de consultas (HTTP 403) |
| Dados separados da interface | `src/data/` + `data/projetos.test.js` (todo projeto tem link ou é marcado como código fechado) |
| Ativos importados | `import logo from '../../assets/logo.svg'` em `Navbar.jsx` e `Footer.jsx`; fontes via `@fontsource` |
| Build e deploy | `npm run build -- --base=/ads-2-semestre/portfolio/` no GitHub Actions, publicado no Pages |

## Decisões

- **Página única, sem React Router.** O portfólio é uma vitrine de rolagem, como no protótipo. O
  detalhe de cada projeto abre num modal em vez de uma rota.
- **Sem tema claro.** O protótipo só tem o visual escuro.
- **Contato sem backend.** O formulário valida os campos e abre o programa de e-mail com a mensagem
  pronta (`mailto:`).
- **API do GitHub sem token.** Uma chave ficaria visível no código publicado. Sem chave, o limite é de
  60 consultas por hora por visitante; se passar disso, a seção mostra o erro e o resto da página segue
  funcionando.
- **Conteúdo conferido com o currículo e o GitHub.** O protótipo do Figma tinha projetos e datas
  desatualizados e links que não existem mais; projetos, experiência e formação seguem o currículo.
  Projetos de código fechado (Agiliza, SafeWork, Ouvidoria) aparecem sem link, com aviso no detalhe.
- **"Frazao" sem til no título.** A fonte Orbitron desenha o til como um traço inclinado, que parece um
  acento grave; o protótipo já escrevia assim.
