# Entrega 3 · Interatividade e useState

App interativa da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas** (Semana 10): um
carrinho de compras com estado gerenciado por `useState`, estilizado com Tailwind CSS 3.

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | Contador com `useState` para ver o ciclo de re-renderização | `src/components/Contador.jsx` |
| 2. Mini projeto | Lista de produtos, adicionar e remover itens com spread operator, total calculado com `reduce`, botão que muda de cor e texto ao adicionar | `src/App.jsx`, `ProdutoCard.jsx`, `Carrinho.jsx` |
| 3. Desafio | Checkout com validação: nome vazio gera borda vermelha e mensagem de erro (e-mail também é validado) | `src/components/Checkout.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão: por que não mutar o estado

**O problema de `carrinho.push(item)`.** O React decide se precisa renderizar de novo comparando a
referência do valor do estado com a anterior. `push` altera o array **no mesmo lugar**: a
referência continua a mesma, então o React entende que nada mudou e a tela não atualiza. Além
disso, o estado muda fora da função atualizadora, e isso quebra o fluxo previsível do React (e
ferramentas como o StrictMode ou o Concurrent Rendering, que podem renderizar o componente mais de
uma vez, passam a gerar resultados inconsistentes).

**O papel do spread operator.** `[...carrinho, item]` cria um **array novo** com os itens antigos
mais o novo. Como a referência é diferente, `setCarrinho` sinaliza ao React que houve mudança e ele
renderiza de novo. O mesmo vale para objetos (`{ ...item, quantidade: 2 }`) e para `map`/`filter`,
que também devolvem arrays novos. O estado antigo permanece intacto, o que mantém a atualização
previsível e facilita depurar: cada renderização enxerga um "retrato" imutável dos dados.
