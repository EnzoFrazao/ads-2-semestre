# De olho no deputado

Projeto do slide 6 do Pin TechX de React: escolha o estado e o deputado federal e veja como ele usa a
cota parlamentar no ano. Mostra o total, o gasto por mês, as categorias, quem mais recebeu, as notas
recentes e a comparação com a média dos deputados do mesmo estado.

**No ar:** https://enzofrazao.github.io/ads-2-semestre/de-olho-no-deputado/

Dados: [API de Dados Abertos da Câmara](https://dadosabertos.camara.leg.br/swagger/api.html), sem chave
e sem servidor próprio.

![Página do deputado no desktop](docs/prints/desktop-deputado.png)

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run lint     # oxlint
npm test         # testes das funções de soma (node:test)
```

Precisa de internet: os dados vêm da API da Câmara.

## Como está organizado

| Pasta | O que tem |
|---|---|
| `src/pages` | Início (lista por estado), Deputado, Acompanhando, Sobre e 404 |
| `src/components` | Peças reaproveitadas: card do deputado, gráfico mensal, lista de categorias, comparação, estados de carregando/erro/vazio |
| `src/services/camara.js` | Todo `fetch` da API, com fila (no máximo 3 requisições ao mesmo tempo) e novas tentativas |
| `src/hooks/useCarregar.js` | Efeito que busca dados, cancela a busca antiga com `AbortController` e trata erro |
| `src/contexts` | Deputados acompanhados (Context + `localStorage`) |
| `src/lib/despesas.js` | Funções puras de soma e formatação, testadas em `despesas.test.js` |

## Regras dos números

- Valor de cada despesa = `valorDocumento − valorGlosa`. O campo `valorLiquido` vem com o sinal
  trocado na API e não é usado.
- Passagens com `valorDocumento` negativo são créditos de bilhete e descontam do total.
- A média do estado usa os outros deputados em exercício que gastaram no ano.

Conferência feita em 07/12/2026: um script Python independente chegou aos mesmos números do app para
Átila Lira (PI) em 2026 (total, média do estado e posição).

## Limites conhecidos

- A Câmara limita requisições seguidas (responde 429 sem CORS). A fila e as novas tentativas
  resolveram nos testes com o Piauí (10 deputados); estados grandes, como São Paulo, demoram mais
  para comparar e não foram testados.
- A Câmara publica notas com atraso, então o mês atual vem incompleto.
- Não há testes de componente nem de ponta a ponta; a interface foi conferida manualmente no
  navegador (desktop e viewport de celular 390 px), não em um celular de verdade.
- Publicado no GitHub Pages pelo workflow `.github/workflows/ci-cd.yml` (push na `main`). Como o Pages
  não tem fallback de SPA, `github-pages-404.html` vira o `404.html` do site e devolve as rotas do app;
  a primeira resposta dessas rotas tem status 404, embora a página abra certo.
