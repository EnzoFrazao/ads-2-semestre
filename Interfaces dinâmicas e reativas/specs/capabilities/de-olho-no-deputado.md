---
id: de-olho-no-deputado
contract_status: confirmed
implementation_status: implemented
last_verified: 2026-12-07
last_verified_ref: working-tree
---

# De olho no deputado (projeto do Pin TechX)

## Finalidade e limites

App React do slide 6 do Pin TechX de React (`pin-de-olho-no-deputado/`). Mostra como cada deputado
federal usa a cota parlamentar no ano. Tema escolhido pelo aluno em 2026-12-07 entre opções propostas.
Não é entrega do EAD; não tem enunciado. Não substitui a fonte oficial da Câmara.

## Atores, permissões, entradas e resultados

- Visitante anônimo; sem login nem backend.
- Entradas: estado (UF), nome, partido, deputado e ano (2023 até o ano atual).
- Resultados: lista de deputados em exercício; por deputado e ano: total, média mensal, maior
  categoria, gasto por mês, categorias, 5 maiores fornecedores, notas recentes com link e, sob pedido,
  comparação com a média do estado e posição no ranking estadual.

## Contrato comportamental e critérios de aceite

- Filtros de estado, nome (sem acento) e partido ficam na URL (`?uf=&q=&partido=`); padrão `PI`.
- Ano do deputado na URL (`/deputado/:id?ano=`).
- Toda tela com API trata carregando, erro (com "Tentar de novo") e vazio.
- Trocar de deputado ou ano cancela a busca anterior (`AbortController`).
- A comparação com o estado só busca quando a pessoa clica e mostra progresso.
- Deputados acompanhados persistem no `localStorage` (`de-olho:acompanhados`), com contador no cabeçalho.
- Página Sobre explica fonte, regra de soma e limites. Rota desconhecida mostra 404.

## Invariantes e regras de negócio

- Valor de uma despesa = `valorDocumento − valorGlosa` (glosa nula vale 0). `valorLiquido` não é usado:
  a API o devolve com o sinal trocado na maioria das linhas.
- `valorDocumento` negativo (crédito de passagem) desconta do total.
- Média do estado = média dos outros deputados em exercício com total > 0 no ano.
- Somas e formatação ficam em funções puras (`src/lib/despesas.js`).

## Estado atual e lacunas

- Implementado; build, lint e testes limpos; conferido no navegador em 2026-12-07.
- Totais de Átila Lira (PI, 2026) e a média do Piauí conferidos com script Python independente.
- Comparação testada só com o Piauí (10 deputados); estados grandes não testados.
- Publicado no GitHub Pages: https://enzofrazao.github.io/ads-2-semestre/de-olho-no-deputado/ (conferido em 2026-12-07, incluindo recarregar `/deputado/:id`).

## Evidências de implementação e teste

- Implementação: `pin-de-olho-no-deputado/src/`.
- Reproduzível: `npm install && npm run build && npm run lint && npm test` na pasta.
- Prints: `pin-de-olho-no-deputado/docs/prints/`.

## Relações

- Design: `../changes/2026-12-07-de-olho-no-deputado.md`.
- Decisões: P-001 (resolvida, GitHub Pages).
- Uso: slide 6 de `pin-techx-apresentacao/`.
