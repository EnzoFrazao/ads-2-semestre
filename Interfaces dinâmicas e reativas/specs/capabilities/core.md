---
id: core
contract_status: confirmed
implementation_status: implemented
last_verified: 2026-12-01
last_verified_ref: working-tree
---

# Entregas de React (Semanas 08 a 15/16)

## Finalidade e limites

Atender aos 8 entregáveis da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**. O
contrato é o enunciado de cada atividade no EAD. Cada entrega pede 4 partes: exercício guiado, mini
projeto, desafio e reflexão respondida no `README.md`. Todas vencem em 2026-12-17 23:59.

## Atores, permissões, entradas e resultados

- Aluno entrega **somente o link** do repositório no GitHub, como texto online (mesmo método das
  entregas anteriores: "Link para repositório: <URL da pasta no GitHub>").
- Avaliador abre o link; o repositório precisa estar público.

## Contrato comportamental e critérios de aceite

| Entrega | Critério principal do enunciado |
|---|---|
| 1 | Pelo menos 4 componentes (`Header`, `Footer`, `Card`, `App`) + `Lista` com `.map()` e `key`; Fragment no `App` |
| 2 | Tailwind configurado (`content` aponta para `src`); `Button`, `Badge`, `Input`, `Card` com variações por props; `Alert` com `success`, `error`, `warning` |
| 3 | Estado com `useState`; adicionar e remover com spread; total; feedback no botão; checkout com validação de nome vazio |
| 4 | Lifting state up; `useEffect` atualizando o título da aba; `setInterval` com cleanup |
| 5 | Mínimo 3 rotas; NavBar responsiva com `NavLink`; `Outlet`; rota `/item/:id` com `useParams` |
| 6 | API pública com estados carregando, erro, sucesso e vazio (404) com botão "Limpar" |
| 7 | Estrutura `components`, `pages`, `services`, `contexts`, `hooks`; Router com Layout; 3 páginas; serviço de API; `ThemeContext` salvo no `localStorage` |
| Portfólio | Página única do portfólio do Figma em React, só com conteúdo do semestre; filtro, modal, API do GitHub com 4 estados e formulário validado; publicada no GitHub Pages ([design](../changes/2026-12-07-portfolio-react.md)) |
| 8 | Build de produção limpo; deploy na Vercel/Netlify com SPA fallback; README com prints (desktop e mobile), tecnologias, como rodar e link do deploy; link do deploy na entrega |

## Invariantes e regras de negócio

- Cada entrega vive em pasta própria dentro de `Interfaces dinâmicas e reativas/`.
- Cada README responde a pergunta de reflexão da própria entrega.
- Nenhuma entrega depende de outra em tempo de execução.

## Estado atual e lacunas

- Entregas 1 a 8: código escrito, `build` e `lint` limpos, comportamento conferido manualmente.
- Entrega 8: publicada na Netlify em https://pokedex-ads-interfaces.netlify.app (2026-12-01).
- Portfólio (`portfolio-react/`): implementado em 2026-12-08; `npm test`, `build` e `lint` limpos. Publicação
  em https://enzofrazao.github.io/ads-2-semestre/portfolio/ depende do merge na `main`.
- O envio dos links no EAD é feito pelo aluno/assistente fora do repositório; este documento não
  registra o status de envio.

## Evidências de implementação e teste

- Implementação: `entrega1-react-componentes/` até `entrega8-projeto-final-deploy/` e `portfolio-react/`.
- Reproduzível: `npm install && npm run build && npm run lint` dentro de cada pasta.

## Relações

- Decisões abertas: nenhuma (ver `../open-decisions.md`).
- ADR relacionado: nenhum.
