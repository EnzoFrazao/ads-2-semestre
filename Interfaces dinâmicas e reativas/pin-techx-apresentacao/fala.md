# Fala do Pin TechX: como funciona uma interface em React

Pitch de 3 minutos + 2 de perguntas · slides em `slides-pin-techx-react.pdf`.

Como usar: leia em voz alta, no seu ritmo, com o slide na tela. O texto em *itálico entre colchetes* é
gesto ou ação, não é para falar. Nos slides 3 a 5 você explica **o que é cada conceito e para que
serve**; o projeto entra só no slide 6.

---

## Slide 1 · Capa (≈ 10 s)

> Boa tarde, eu sou o Enzo. Eu vou explicar como uma tela é construída em React. E mostrar onde usei isso no meu portfólio.

## Slide 2 · Como se monta (≈ 22 s)

*[Aponte para as três peças, da esquerda para a direita.]*

> Para ficar simples, pensem em LEGO. Os **components** são as peças: eu monto uma vez e encaixo onde precisar. As **props** mudam cada peça, como a cor. O **state** é a peça com luz: você aperta e ela muda. E os **effects** são a peça com um cabo, que busca coisas fora da caixa.

## Slide 3 · Componentes (≈ 26 s)

*[Aponte para os três pontos e depois para a última linha do código.]*

> Então, primeiro, o **component**, que é uma função que devolve um pedaço da tela. O nome começa com letra maiúscula, e o que ele devolve é o **JSX**, que é um HTML escrito dentro do JavaScript. As **props** são os dados que o pai passa para o filho, e o filho só lê. O mesmo botão vira primário ou neutro só pela prop `variante`.

## Slide 4 · Estado e eventos (≈ 28 s)

*[No código, aponte primeiro para o botão e depois para o input.]*

> A partir disso vem o **state**, que é a memória do component. O `useState` me dá o valor e a função que troca esse valor. Quando ele muda, o React desenha a tela de novo. Quem chama essa função é um **event**, como o clique. Eu passo `onClick={salvar}`, sem parênteses, para não executar na hora. E eu não altero o state direto: eu crio uma lista nova.

## Slide 5 · Efeitos, API e rotas (≈ 25 s)

*[Aponte para o `[url]` no fim do código e depois para os quatro estados.]*

> Depois disso, os **effects**. O `useEffect` roda depois que a tela aparece, e é ali que eu busco dados numa **API**. A lista no final é o **dependency array**, que diz quando rodar de novo. Eu confiro o `response.ok`, porque o `fetch` não avisa um erro 404. E o **React Router** mostra uma página para cada endereço, sem recarregar o site.

## Slide 6 · Meu portfólio em React (≈ 54 s)

*[Aponte para o card de cada vez, da esquerda para a direita.]*

> E, juntando tudo, eu reescrevi em React o meu **portfólio**, que eu tinha prototipado no Figma.

*[Card 1.]*

> Nos projetos, cada card é um **component**, o `ProjectCard`, que recebe o projeto por **props**. O filtro fica no `useState`, e cada card da lista tem a sua **key**.

*[Card 2.]*

> No detalhe, o modal recebe o conteúdo por **children**. Eu uso `useRef` para colocar o foco no botão de fechar, e `useEffect` para o Esc funcionar.

*[Card 3.]*

> No contato, é um **controlled form**: o `useState` guarda os campos, o `onChange` atualiza e o `onSubmit` valida.

*[Card 4.]*

> E na atividade do GitHub, eu criei um **custom hook**, o `useRepositorios`. Ele usa `useEffect` para buscar na API e `AbortController`, que cancela a busca se a tela sair. A API limita as consultas, então eu trato carregando, erro, vazio e sucesso.

*[Se a internet falhar, siga pelos cards: os prints já estão no slide.]*

## Slide 7 · Encerramento (≈ 12 s)

> Resumindo: os components montam a tela, o state guarda o que muda e os effects ligam com o que está fora. Obrigado! Fico à disposição para as perguntas.

*[Aponte para o QR e acrescente: "O QR code leva ao portfólio no ar". Ele abre https://enzofrazao.github.io/ads-2-semestre/portfolio/]*
