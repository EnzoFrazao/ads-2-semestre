# Entrega 1 · Fundamentos de React e Componentes

Primeira aplicação React da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**
(Semana 08), criada com Vite (template React).

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | Projeto criado com Vite, boilerplate removido (`App.css`, `assets`, contador de exemplo) e pasta `src/components` criada | `src/` |
| 2. Mini projeto | `Header` (título), `Footer` (texto de rodapé) e `Card` (dados via props), montados no `App` dentro de um Fragment `<> </>` | `src/components/`, `src/App.jsx` |
| 3. Desafio | `Lista` recebe um array de strings por props e renderiza uma `<ul>` com `.map()` e `key` única | `src/components/Lista.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

## Como rodar

```bash
npm install
npm run dev
```

Para gerar o build de produção: `npm run build`.

## Reflexão: imperativo × declarativo e Virtual DOM

**Abordagem imperativa (JavaScript puro).** Eu descrevo *como* chegar ao resultado, passo a passo:
buscar o elemento (`document.querySelector`), criar nós (`createElement`), alterar texto e classes,
inserir e remover filhos. Eu sou responsável por manter a tela coerente com os dados. Quanto maior
a tela, mais fácil esquecer de atualizar um pedaço, e o código vira uma sequência de manipulações
espalhadas.

**Abordagem declarativa (React).** Eu descrevo *o que* a interface deve mostrar para um dado estado:
o componente é uma função que recebe props e devolve JSX. Quando os dados mudam, o React recalcula
a descrição e cuida de atualizar o DOM. Eu penso em "como a tela fica quando a lista tem 3 itens",
não em "qual nó eu removo".

**Por que o Virtual DOM otimiza.** Mexer no DOM real é caro (recalcula layout e pinta a tela). O
React mantém uma representação leve da árvore em memória (o Virtual DOM). A cada atualização ele
gera uma nova árvore, compara com a anterior (*diffing*) e aplica no DOM real **só as diferenças**,
em lote. Por isso a `key` na lista importa: é ela que permite ao React reconhecer qual item mudou,
entrou ou saiu, em vez de recriar a lista inteira.
