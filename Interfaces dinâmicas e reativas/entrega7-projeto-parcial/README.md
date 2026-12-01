# Entrega 7 · Projeto Final (entrega parcial)

Esqueleto do projeto final da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**
(Semana 14): uma Pokédex com React 19, Vite, React Router, Tailwind CSS 3 e a PokéAPI. A versão
completa e publicada está na [entrega 8](../entrega8-projeto-final-deploy/).

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | Estrutura de pastas definida: `components`, `pages`, `services`, `contexts`, `hooks` | `src/` |
| 2. Mini projeto | React Router com `Layout` (Header, Footer e `Outlet`); 3 páginas ligadas no menu (Home, Pokémons, Sobre); `services/api.js` com o `fetch` pronto; `Button` e `Card` com Tailwind | `src/App.jsx`, `src/pages/`, `src/services/` |
| 3. Desafio | `ThemeContext`/`ThemeProvider` (Context API) alterna tema claro/escuro em todo o app e salva a escolha no `localStorage`. Sem preferência salva, usa o tema do sistema | `src/contexts/`, `src/hooks/useTheme.js` |
| 4. Reflexão | Resposta abaixo | este arquivo |

A rota **/pokemons** já está conectada à API: lista 20 Pokémons com estados de carregando e erro.

## Estrutura

```
src/
├── components/   Button, Card, Header, Footer, Layout, ThemeToggle, Pokebola, Estados
├── pages/        Home, Pokemons, Sobre, NaoEncontrada
├── services/     api.js (fetch e transformação dos dados)
├── contexts/     ThemeContext.js, ThemeProvider.jsx
└── hooks/        useTheme.js
```

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão: separar `pages`, `components` e `services`

À medida que o projeto cresce, misturar tudo num mesmo arquivo cobra o preço:

- **`pages/`** são telas ligadas a uma rota. Decidem *o que* mostrar e juntam as peças. Mudar uma
  tela não deve exigir mexer em botões ou na chamada de API.
- **`components/`** são peças reutilizáveis e sem conhecimento de rota ou de API. Um `Card` serve
  na Home e na listagem; corrigir o `Card` corrige todos de uma vez.
- **`services/`** concentram a lógica de dados. Se a URL da API mudar, ou se eu trocar `fetch` por
  outra biblioteca, altero **um** arquivo e nenhuma página precisa saber.

Os ganhos são **reuso** (sem copiar e colar), **manutenção** (cada mudança tem um lugar óbvio),
**testabilidade** (serviços e componentes se testam isolados) e **trabalho em equipe** (pessoas
diferentes mexem em pastas diferentes sem conflito). Cada pasta tem uma responsabilidade única, e
isso torna o código mais fácil de ler e de encontrar.
