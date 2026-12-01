# Estratégia e mapa de testes

**Última verificação:** 2026-12-01

## Gates

| Comando | Evidência |
|---|---|
| `npm test` | 32 testes das funções puras de `logica.js` (`node --test`) |
| Workflow `ci-cd.yml` | Roda `npm test` do app antes de publicar no Pages |

## Responsabilidade por camada

| Comportamento | Local |
|---|---|
| Regras do carrinho, filtro, total, leitura do armazenamento e validação do pedido | `test/logica.test.js` |
| Eventos, renderização, persistência e mensagens | Verificação manual no navegador |

## Mapa por capacidade

| Capability | Arquivos ou globs | Situação |
|---|---|---|
| `core` | `test/logica.test.js` | Lógica coberta; DOM verificado manualmente |

## Lacunas

- Não há teste automatizado de DOM nem E2E. Em 2026-12-01 a camada de DOM foi exercitada à mão
  no navegador: adicionar, alterar e remover itens, filtrar, buscar, recarregar com o carrinho
  salvo, finalizar com e sem erro, nome com HTML exibido como texto e layout em 375 px.
- A abertura direta por `file://` não foi verificada; a verificação usou servidor local.
