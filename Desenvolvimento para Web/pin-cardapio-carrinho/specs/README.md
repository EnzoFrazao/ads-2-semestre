# Memória técnica do projeto

Este diretório contém o contrato necessário para compreender e modificar o Cantina Dev.

## Ordem de leitura

1. Leia este índice.
2. Abra somente a capability relacionada.
3. Consulte `system.md` para confirmar o implementado.
4. Consulte `testing.md` antes de alterar cobertura.
5. Leia ADRs e decisões abertas citados.

## Autoridade

| Documento | Autoridade |
|---|---|
| `capabilities/*.md` | Contrato e estado de entrega |
| `system.md` | Arquitetura realmente implementada |
| `testing.md` | Estratégia e mapa de evidências |
| `open-decisions.md` | Questões que não podem ser inventadas |
| `history.md` | Marcos; Git preserva o detalhe |

## Roteamento por tarefa

| Tema | Ler |
|---|---|
| Cardápio, carrinho e pedido | `capabilities/core.md` |
| Arquitetura e arquivos | `system.md` |
| Testes | `testing.md` |

## Manutenção

- Mudança funcional atualiza a capability.
- Mudança de evidência atualiza `testing.md`.
- Decisão duradoura cria ou substitui ADR.
- Marco relevante atualiza `history.md`.
