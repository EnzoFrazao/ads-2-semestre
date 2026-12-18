# Pokédex · Projeto final

Aplicação React completa da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**
(ADS, 2º semestre): busca, listagem paginada, detalhes e favoritos de Pokémons, com dados da
[PokéAPI](https://pokeapi.co/).

> 🔗 **Deploy:** ficou na Netlify durante o semestre e foi retirado do ar em 18/12/2026
> 📁 **Código:** esta pasta do repositório (`Interfaces dinâmicas e reativas/entrega8-projeto-final-deploy`)

## Prints

| Desktop · listagem | Desktop · detalhes (tema claro) |
|---|---|
| ![Listagem de Pokémons no desktop](docs/desktop-listagem.png) | ![Detalhes do Pikachu no desktop](docs/desktop-detalhes.png) |

| Mobile · home | Mobile · menu |
|---|---|
| <img src="docs/mobile-home.png" width="300" alt="Home no celular"> | <img src="docs/mobile-menu.png" width="300" alt="Menu aberto no celular"> |

Tema escuro: ![Home no tema escuro](docs/desktop-home-escuro.png)

## Funcionalidades

- **Busca** por nome ou número (`pikachu`, `25`), com tela amigável quando o Pokémon não existe.
- **Listagem paginada** de toda a Pokédex. A página atual fica na URL (`/pokemons?pagina=3`).
- **Detalhes** em rota dinâmica (`/pokemon/:nome`): tipos em português, altura, peso, habilidades e status base, com o fundo e as barras na cor do tipo do Pokémon.
- **Favoritos** salvos no `localStorage`, compartilhados entre listagem, detalhes e a página `/favoritos`.
- **Tema claro/escuro** com Context API; usa a preferência do sistema na primeira visita.
- **Estados de interface** em todas as chamadas: carregando, erro (com "Tentar novamente") e vazio.
- **Responsivo**: grade adaptável e menu hambúrguer no celular.
- **Acabamento visual**: fonte Inter, esqueletos de carregamento na listagem, animações suaves (respeitam `prefers-reduced-motion`), destaques na Home e título da aba por página.

## Tecnologias

React 19 · Vite · React Router · Tailwind CSS 3 · Context API · `fetch` + `AbortController` · fonte Inter (`@fontsource-variable/inter`)

## Estrutura

```
src/
├── components/   Button, Card, Header, Footer, Layout, ThemeToggle,
│                 Pokebola, PokemonCard, BuscaForm, Estados
├── lib/          tipos.js (cores e nomes em português dos tipos e dos status)
├── pages/        Home, Pokemons, Detalhes, Favoritos, Sobre, NaoEncontrada
├── services/     api.js (única camada que conhece a PokéAPI)
├── contexts/     ThemeContext/ThemeProvider, FavoritesContext/FavoritesProvider
└── hooks/        useTheme, useFavorites
public/_redirects   fallback de SPA para a Netlify
vercel.json         fallback de SPA para a Vercel
```

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # build de produção na pasta dist/
npm run preview    # serve o build de produção
```

## Deploy

Foi publicado na **Netlify** com a CLI (fora do ar desde 18/12/2026): `npm run build` e `netlify deploy --prod --dir dist`. O mesmo
projeto também roda na Vercel: o projeto vive numa subpasta do repositório de estudos, então o
**Root Directory** é `Interfaces dinâmicas e reativas/entrega8-projeto-final-deploy` (preset Vite,
build `npm run build`, saída `dist`).

**SPA fallback.** Em uma SPA, quem resolve as rotas é o navegador. Se alguém abrir
`/pokemon/pikachu` direto (ou der F5), o servidor procura um arquivo com esse caminho, não acha e
responde 404. A regra de reescrita manda toda rota para o `index.html`, e o React Router decide a
tela:

- Vercel: `vercel.json` (`rewrites` de `/(.*)` para `/index.html`)
- Netlify: `public/_redirects` (`/*  /index.html  200`)

## Verificação feita antes do deploy

- `npm run build` sem erros e `npm run lint` sem avisos.
- Build de produção testado localmente (`npm run preview`): home, listagem, paginação, busca,
  detalhes, favoritos, Pokémon inexistente (estado vazio) e rota inexistente (404).
- Layout conferido em 1280 px e 390 px de largura.
- Produção testada: `/`, `/pokemon/pikachu`, `/favoritos` e uma rota inexistente respondem 200 (SPA
  fallback) e o Pikachu carrega da PokéAPI no site publicado.

## Reflexão: por que documentar e publicar importa

Um projeto no GitHub sem README e sem endereço público obriga quem avalia a clonar, instalar e
rodar para só então descobrir o que ele faz. Quase ninguém faz isso. Com o projeto **publicado**,
basta um clique para ver o resultado funcionando, e isso prova que sei levar uma aplicação até o
fim, do código ao ar, incluindo detalhes como o fallback das rotas.

O **README** costuma ser a primeira (e muitas vezes a única) coisa que uma pessoa recrutadora lê:
ela tem poucos minutos por candidato. Em um bom README ela encontra o que o projeto resolve, as
tecnologias, prints, como rodar e o link do deploy. Isso mostra comunicação clara, organização e
cuidado com quem vai usar ou manter o código, qualidades tão relevantes quanto saber programar. O
portfólio publicado e documentado funciona como evidência, e não só como declaração, de que sei
construir e entregar software.
