---
id: core
contract_status: draft
implementation_status: implemented
last_verified: 2026-12-01
last_verified_ref: working-tree
---

# Cardápio e pedido da OxyCantina

## Finalidade e limites

Permitir que uma pessoa do Oxygeni Hub escolha itens de uma cafeteria, monte um pedido e o confirme,
para retirar no balcão ou receber em um dos locais do Hub.
Fora do escopo: pagamento, envio do pedido, contas de usuário, entrega fora do Hub e qualquer servidor.

O contrato é `draft`. Definido pelo autor: nome OxyCantina, cafeteria que entrega só no Oxygeni Hub,
fotos reais nos itens e os cinco locais de entrega. O restante (itens, preços, mensagens, regras) foi
definido na implementação e ainda não foi revisado por ele.

## Atores, permissões, entradas e resultados

O cliente (qualquer visitante) escolhe categoria, digita uma busca, adiciona itens, altera
quantidades, informa nome, forma de receber (retirada ou entrega), o local quando for entrega e
observação opcional. Recebe a lista filtrada, o carrinho com subtotais, o total e uma mensagem de
confirmação ou erro.

## Contrato comportamental e critérios de aceite

- O cardápio tem 12 itens em 4 categorias (cafés, salgados, doces, bebidas), cada um com foto,
  nome, descrição e preço.
- A lista mostra os produtos que combinam com a categoria (ou "todos") e com a busca; a busca ignora
  maiúsculas e acentos; sem resultado, exibe aviso.
- Se a foto de um item não carregar, o emoji do item aparece no lugar.
- Adicionar um produto já presente soma 1 à quantidade; diminuir até 0 remove o item; remover
  elimina a linha.
- O total é a soma dos subtotais arredondada a 2 casas e aparece em reais (pt-BR).
- O carrinho persiste ao recarregar; dados salvos inválidos ou de produtos inexistentes são
  descartados sem erro.
- O campo "Entregar em" só aparece quando a forma é entrega; as opções são Sala Incode, Sala Alpha,
  Casulo, Apple Lab e Reset. Voltar para retirada esconde o campo e limpa a escolha.
- Finalizar com carrinho vazio mostra "Seu carrinho está vazio."; com nome de menos de 3 letras
  (após remover espaços) mostra "Informe seu nome (mínimo 3 letras)."; em entrega sem um local
  válido mostra "Escolha o local de entrega." e leva o foco ao campo.
- Finalizar com sucesso mostra a confirmação com nome, quantidade, total e a forma ("retirada no
  balcão" ou "entrega em <local>"), e esvazia o carrinho.
- Textos digitados pelo usuário aparecem como texto, nunca como HTML.
- A página é utilizável em 375 px de largura (uma coluna) e usa duas colunas a partir de 900 px.

## Invariantes e regras de negócio

- Quantidades são inteiros maiores que zero.
- As funções de `logica.js` não alteram seus argumentos.
- A entrega só é aceita para os locais de `LOCAIS_ENTREGA` (`dados.js`).

## Estado atual e lacunas

Implementado. Lacunas: nenhuma suíte automatizada de DOM; abertura por `file://` não verificada
(ver `../testing.md`).

## Evidências de implementação e teste

- Implementação: `index.html`, `style.css`, `dados.js`, `logica.js`, `app.js`, `fotos/`.
- Teste reproduzível da lógica e dos dados: `npm test`.
- Verificação manual do DOM em 2026-12-01, descrita em `../testing.md`.

## Relações

- Decisão aberta: nenhuma.
- ADR relacionado: nenhum.
