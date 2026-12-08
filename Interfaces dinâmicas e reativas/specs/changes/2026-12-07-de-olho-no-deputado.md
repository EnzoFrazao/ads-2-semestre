---
id: 2026-12-07-de-olho-no-deputado
status: implemented
date: 2026-12-07
affected_capabilities: [de-olho-no-deputado]
---

# De olho no deputado

## Problema e contexto

O slide 6 do Pin TechX de React precisa de um projeto que junte componentes, estado e efeitos com um
tema atual. Um primeiro projeto (previsão de calor) foi descartado pelo aluno por ser trivial.

## Resultado esperado

App que mostra os gastos da cota parlamentar por deputado e ano, com comparação estadual.

## Escopo

Lista por estado com filtros, página do deputado, acompanhados, Sobre, 404, testes das somas.

## Não escopo

Deploy, backend, histórico anterior à 57ª legislatura, alertas, análise de irregularidade.

## Alternativas e decisão

- Somar `valorLiquido`: rejeitado, sinal trocado na API.
- Média do estado sempre calculada: rejeitado, são dezenas de requisições; virou ação sob pedido.
- `/deputados/{id}`: trocado por `/deputados?id=&idLegislatura=57`, porque o cache da Câmara às vezes
  devolvia a rota sem CORS.

## Solução e fluxo

`services/camara.js` faz cada `fetch` com fila (3 simultâneas) e até 3 novas tentativas (1, 2, 4 s)
para falha de rede, 429 e 5xx. `hooks/useCarregar.js` executa a busca por chave, cancela a anterior e
deriva o "carregando". `lib/despesas.js` resume as despesas. Totais ficam em cache de módulo.

## Interfaces e dados afetados

API pública da Câmara (`/deputados`, `/deputados/{id}/despesas`, paginada em 100 com `x-total-count`).
`localStorage`: `de-olho:acompanhados`.

## Falhas, segurança e compatibilidade

429 chega ao navegador como erro de CORS; a fila e as novas tentativas mitigam. Após as tentativas, a
tela mostra erro com "Tentar de novo". Sem dados pessoais além do que a Câmara publica.

## Estratégia de testes

`node:test` nas funções puras; build, lint; conferência manual em 390 e 1280 px; script Python
independente para os totais.

## Critérios de aceite

Os da capability `de-olho-no-deputado`.

## Consolidação na memória viva

Capability `de-olho-no-deputado`, `system.md`, `testing.md`, `history.md`, `open-decisions.md` (P-001).
