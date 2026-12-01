---
id: core
contract_status: draft
implementation_status: implemented
last_verified: 2026-12-01
last_verified_ref: working-tree
---

# Cardápio com carrinho

## Finalidade e limites

Permitir que uma pessoa escolha itens de um cardápio fictício, monte um pedido e o confirme.
Fora do escopo: pagamento, envio do pedido, contas de usuário e qualquer servidor.

O contrato é `draft`: o projeto foi escolhido pelo autor, mas os detalhes abaixo foram definidos
na implementação e ainda não foram revisados por ele.

## Atores, permissões, entradas e resultados

O cliente (qualquer visitante) escolhe categoria, digita uma busca, adiciona itens, altera
quantidades, informa nome, forma de recebimento (retirada ou entrega) e observação opcional. Recebe
a lista filtrada, o carrinho com subtotais, o total e uma mensagem de confirmação ou erro.

## Contrato comportamental e critérios de aceite

- A lista mostra os produtos que combinam com a categoria (ou "todos") e com a busca; a busca ignora
  maiúsculas e acentos; sem resultado, exibe aviso.
- Adicionar um produto já presente soma 1 à quantidade; diminuir até 0 remove o item; remover
  elimina a linha.
- O total é a soma dos subtotais arredondada a 2 casas e aparece em reais (pt-BR).
- O carrinho persiste ao recarregar; dados salvos inválidos ou de produtos inexistentes são
  descartados sem erro.
- Finalizar com carrinho vazio mostra "Seu carrinho está vazio."; com nome de menos de 3 letras
  (após remover espaços) mostra "Informe seu nome (mínimo 3 letras)."
- Finalizar com sucesso mostra a confirmação com nome, quantidade, total e forma, e esvazia o
  carrinho.
- Textos digitados pelo usuário aparecem como texto, nunca como HTML.
- A página é utilizável em 375 px de largura (uma coluna) e usa duas colunas a partir de 900 px.

## Invariantes e regras de negócio

- Quantidades são inteiros maiores que zero.
- As funções de `logica.js` não alteram seus argumentos.

## Estado atual e lacunas

Implementado. Lacunas: nenhuma suíte automatizada de DOM; abertura por `file://` não verificada
(ver `../testing.md`).

## Evidências de implementação e teste

- Implementação: `index.html`, `style.css`, `dados.js`, `logica.js`, `app.js`.
- Teste reproduzível da lógica: `npm test`.
- Verificação manual do DOM em 2026-12-01, descrita em `../testing.md`.

## Relações

- Decisão aberta: nenhuma.
- ADR relacionado: nenhum.
