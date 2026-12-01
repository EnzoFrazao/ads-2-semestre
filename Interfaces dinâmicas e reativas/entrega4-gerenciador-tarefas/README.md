# Entrega 4 · Lifting State Up e useEffect

Gerenciador de tarefas da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**
(Semana 11): componentes que compartilham estado por *lifting state up* e usam `useEffect` para
efeitos colaterais. Estilizado com Tailwind CSS 3.

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | O estado da lista saiu de dentro de um filho e subiu para o `App`, que o repassa por props aos irmãos | `src/App.jsx` |
| 2. Mini projeto | `App` (estado das tarefas), `Formulario` (recebe a função `onAdicionar`), `Lista` (recebe o array). `useEffect` atualiza o título da aba, por exemplo "2 tarefas pendentes" | `src/App.jsx`, `src/components/` |
| 3. Desafio | `Cronometro` com `setInterval` dentro de `useEffect` e `clearInterval` no cleanup. O botão "desmontar cronômetro" mostra o cleanup agindo | `src/components/Cronometro.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`?** O efeito passa a rodar
**depois de toda renderização**, e não só quando algo relevante mudou. Em casos simples só gasta
processamento. Em casos com `setState` dentro do efeito, vira um laço infinito: o efeito altera o
estado, o estado causa nova renderização, a renderização dispara o efeito de novo. Com `[]` o efeito
roda uma vez, na montagem. Com `[pendentes]` roda na montagem e sempre que `pendentes` mudar, que é
o caso do título da aba neste projeto.

**Como funciona o fluxo de dados no lifting state up?** Quando dois componentes irmãos precisam do
mesmo dado, o estado sobe para o ancestral comum mais próximo (aqui, o `App`). O fluxo é de mão
única: os **dados descem** por props (`Lista` recebe `tarefas`) e os **eventos sobem** por funções
passadas em props (`Formulario` chama `onAdicionar`, e quem altera o estado é o pai). Há uma única
fonte da verdade, então `Formulario`, `Lista` e o título da aba nunca ficam dessincronizados.
