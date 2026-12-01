# Entrega 6 · Consumo de API Pública (PokéAPI)

Buscador de Pokémon da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas** (Semana
13). Consome a [PokéAPI](https://pokeapi.co/) com `fetch` e `async/await`, trata todos os estados da
requisição e exibe os dados em cards do Tailwind CSS 3.

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | Função assíncrona `carregar` (`async/await`) chamada dentro de um `useEffect`, que busca o Pokémon inicial e repete a busca quando `consulta` muda | `src/App.jsx` |
| 2. Mini projeto | Formulário de busca com `useState` e os 3 estados: **carregando** (spinner), **erro** (falha de conexão ou HTTP, com "Tentar novamente") e **sucesso** (card com imagem, tipos, medidas e stats) | `src/App.jsx`, `src/components/` |
| 3. Desafio | Estado **vazio**: se a API devolve 404, aparece "Pokémon não encontrado" com botão **Limpar busca** que reseta | `src/components/Status.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

A chamada HTTP fica isolada em `src/services/pokeapi.js`, e o `AbortController` cancela uma busca
antiga se o usuário pesquisar outra coisa antes de ela terminar.

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão

**Por que `useEffect` é o lugar ideal para chamadas de API?** Buscar dados é um **efeito colateral**:
algo que acontece fora do cálculo da interface. O corpo do componente precisa ser puro, porque o
React o executa várias vezes. Se o `fetch` ficasse solto ali, cada renderização dispararia uma nova
requisição, e ao guardar a resposta no estado causaria outra renderização, formando um laço
infinito. O `useEffect` roda **depois** da renderização, e o array de dependências define quando
repetir (aqui, só quando `consulta` muda). Ele também oferece o *cleanup*, usado para cancelar a
requisição antiga. (Quando a busca é disparada por um clique, como o botão "Buscar", o ideal é
chamar a API direto no evento. Neste projeto o clique só atualiza `consulta` e o efeito faz o resto.)

**Como `try/catch` e `response.ok` ajudam com erros?** O `fetch` só **rejeita** a promessa quando a
rede falha (sem internet, DNS, CORS). Uma resposta 404 ou 500 é, para ele, um sucesso: a promessa
resolve normalmente. Por isso há duas camadas:
- `response.ok` (ou `response.status`) detecta **erros HTTP**. Se for falso, lançamos um `Error`
  (ou um `NaoEncontradoError`, para o 404 virar a tela amigável de "vazio").
- `try/catch` captura tanto esse erro lançado quanto as **falhas de rede** (um `TypeError`), e o
  `catch` decide qual estado de tela mostrar, em vez de a aplicação quebrar ou ficar eternamente
  em "carregando".
