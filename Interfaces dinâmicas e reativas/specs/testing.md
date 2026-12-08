# Estratégia e mapa de testes

**Última verificação:** 2026-12-07

## Gates

Em cada pasta `entregaN-*/`:

| Comando | Evidência |
|---|---|
| `npm run build` | O projeto compila para produção sem erro |
| `npm run lint` | `oxlint` sem avisos |

Em `pin-de-olho-no-deputado/`, também `npm test` (`node --test src/lib/despesas.test.js`, 6 testes).

## Responsabilidade por camada

Não há testes automatizados: são entregas didáticas de interface. O comportamento foi conferido
manualmente em Chrome (build de produção via `npm run preview`), em 2026-12-01:

| Entrega | O que foi conferido |
|---|---|
| 1 | Header, 3 cards e lista renderizam |
| 2 | Variações de Button, Badge e Alert aparecem com as cores do Tailwind |
| 3 | Adicionar ao carrinho, total, validação do checkout (borda vermelha no nome vazio) |
| 4 | Título da aba muda com as pendências; cronômetro conta e é desmontado (cleanup) |
| 5 | `/item/3` mostra o item; link ativo na NavBar em `/itens` |
| 6 | Pikachu carrega; busca inexistente mostra o estado vazio e "Limpar busca" reseta |
| 7 | 20 Pokémons da API (com esqueleto de carregamento); alternância de tema salva no `localStorage` |
| Portfólio | Edge headless no build com a base do Pages (2026-12-08): 6 seções, fontes e logo carregados, sem rolagem horizontal em 1280 e 390 px, menu ativo por seção e em link com âncora, `prefers-reduced-motion` (barra no valor final, animação sem repetição). Painel do navegador: filtro, modal (X, fundo, Esc, filtro preservado), erro da API com rede falsa e "tentar de novo", validação do formulário |
| 8 | Home, listagem, detalhes, favoritos (badge no header e `localStorage`), busca, Pokémon inexistente, página fora do intervalo, rota 404 e menu mobile (1280 px e 390 px), nos temas claro e escuro |

## Mapa por capacidade

| Capability | Evidência | Situação |
|---|---|---|
| `core` | `npm run build` e `npm run lint` por pasta; conferência manual acima | Implementada, sem teste automatizado |
| `core` (portfólio) | `npm test` em `portfolio-react/` (validação, filtros, dados dos projetos, serviço do GitHub) | Funções puras cobertas; componentes só por conferência manual |
| `de-olho-no-deputado` | `npm test` (somas); build e lint; conferência manual em 2026-12-07 (lista PI, busca sem acento, deputado 2026, comparação PI, acompanhar, 404, deputado inexistente, 390 e 1280 px); totais conferidos com script Python | Implementada; componentes sem teste automatizado |

## Lacunas

- Nenhum teste automatizado de componente ou de integração.
- Pin: produção conferida em 2026-12-07 (raiz, rota recarregada, 404 do site; QR do slide decodificado).
- Pin: comparação estadual não testada em estados grandes (ex.: SP); não testado em celular real.
- Produção (entrega 8) conferida só em 2026-12-01: `/`, `/pokemon/pikachu`, `/favoritos` e uma rota
  inexistente respondem 200 e o Pikachu carrega da PokéAPI. Sem monitoramento depois disso.
