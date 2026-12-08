# Fala do Pin TechX: como funciona uma interface em React

Pitch de 3 minutos + 2 de perguntas · slides em `slides-pin-techx-react.pdf`.

Como usar: leia em voz alta, no seu ritmo, com o slide na tela. O texto em *itálico entre colchetes* é
gesto ou ação, não é para falar. Nos slides 3 a 5 você explica **o que é cada conceito e para que
serve**; o projeto entra só no slide 6.

---

## Slide 1 · Capa (≈ 10 s)

> Boa tarde, eu sou o Enzo. Vou explicar como uma interface é construída em React e mostrar um projeto
> que fiz com isso.

## Slide 2 · Como se monta (≈ 20 s)

*[Aponte para as três peças, da esquerda para a direita.]*

> Pensem em LEGO. Os **componentes** são as peças: cada uma é feita uma vez e encaixada onde precisar, e
> a cor e o tamanho vêm das **props**. O **estado** é a peça com luz: quando você aperta, ela muda. E os
> **efeitos** são a peça ligada a um cabo, que busca coisas fora da caixa, como dados da internet.

## Slide 3 · Componentes (≈ 30 s)

*[Aponte para os três pontos e depois para a última linha do código.]*

> Um **componente** é uma função, com nome em letra maiúscula, que devolve **JSX**: um HTML escrito
> dentro do JavaScript. As **props** são os dados que o pai passa para o filho, como os argumentos de uma
> função; o filho só lê. Para o visual uso o **Tailwind**, com classes prontas como `bg-cyan-500`. Aqui,
> o mesmo botão vira primário ou neutro só pela prop `variante`.

## Slide 4 · Estado e eventos (≈ 32 s)

*[No código, aponte primeiro para o botão e depois para o input.]*

> O **estado** é a memória do componente. O `useState` devolve o valor e a função que o troca; quando
> ele muda, o React desenha a tela de novo. Um **evento**, como o clique, chama essa função: passo
> `onClick={salvar}`, sem parênteses, para não executar na hora. No **formulário controlado**, o campo
> mostra o estado e cada tecla atualiza o estado. E nunca altero o estado direto: crio uma lista nova,
> com o spread ou o `filter`.

## Slide 5 · Efeitos, API e rotas (≈ 33 s)

*[Aponte para o `[url]` no fim do código e depois para os quatro estados.]*

> O **useEffect** roda depois que a tela aparece: é ali que busco dados numa **API** com `fetch`. A lista
> no final, as dependências, diz quando rodar de novo. Confiro o `response.ok`, porque o `fetch` não
> avisa de um erro 404, e a tela trata quatro situações: carregando, erro, vazio e sucesso. Com o
> **React Router**, cada endereço mostra uma página sem recarregar o site: isso é uma SPA.

## Slide 6 · De olho no deputado (≈ 38 s)

*[Aponte para as três telas, uma de cada vez.]*

> Juntando tudo, criei o **De olho no deputado**. Os gastos da cota parlamentar são públicos, mas
> difíceis de ler. No app, a pessoa escolhe o estado e o deputado e vê quanto ele gastou no ano, mês a
> mês, em quê e se está acima da média do estado. Os **componentes** montam os cards e os gráficos; o
> **estado** guarda os filtros e quem a pessoa acompanha; e um **efeito** busca os dados na API da
> Câmara. O cuidado: a API limita os pedidos, então uso uma fila com nova tentativa e cancelo a busca
> antiga.

*[Só se sobrar tempo, abra o app e diga enquanto clica: "Escolho o Piauí, abro um deputado e comparo com o estado".]*

*[Se a internet falhar: "A API precisa de rede; aqui estão as telas reais" e fique nos prints.]*

## Slide 7 · Encerramento (≈ 10 s)

> Resumindo: componentes montam a tela, o estado a mantém viva e os efeitos a conectam ao mundo.
> Obrigado! Fico à disposição para as perguntas.

*[Aponte para o QR e acrescente: "O QR code leva ao app no ar". Ele abre https://enzofrazao.github.io/ads-2-semestre/de-olho-no-deputado/]*
