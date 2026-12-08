# Perguntas que a banca pode fazer · React

Você tem 2 minutos de perguntas, então cada resposta cabe em 15 a 30 segundos. Nas perguntas de conceito,
explique o conceito direto; fale do projeto só se pedirem. Se não souber uma resposta, diga o que sabe e que
não aprofundou.

Os níveis: 🟢 básico · 🟡 intermediário · 🔴 técnico e específico. ⭐ = cobrado num enunciado do AVA.

Os exemplos de código da fala única estão nas **entregas da disciplina** (`entrega1-*` a `entrega8-*`).
O projeto do slide 6 é o **De olho no deputado** (`pin-de-olho-no-deputado/`), com perguntas próprias no fim.

---

## ⭐ Fala única (≈ 2 min): design system, componentes, breakpoints, arquitetura e IA

No pin de Web o jurado adiantou esses temas. Se ele perguntar uma coisa de cada vez, responda só com o
parágrafo correspondente.

> **Design system** é o conjunto de decisões visuais e peças reutilizáveis que mantém um produto
> consistente: cores, tipografia, botões, alertas e as regras de uso. No Entregável 2 montei uma base dele
> com React e Tailwind: `Button`, `Alert`, `Badge`, `Card` e `Input`, cada um com variações escolhidas por
> props, como `variant="danger"` ou `size="lg"`.
>
> Isso é a **componentização**: dividir a tela em peças escritas uma vez e usadas em vários lugares. Em
> React, o componente é uma função que recebe props e devolve JSX. As cores de cada variação ficam num
> objeto dentro do componente, com o nome inteiro das classes, porque o Tailwind só gera as classes que
> encontra escritas no código.
>
> E isso **acelera o desenvolvimento**: uma tela nova é montada com peças prontas, e mudar a cor do botão
> principal é mudar uma linha, que vale para todos os botões.
>
> **Breakpoint** é a largura de tela em que o layout muda. Usei os do Tailwind, que são *mobile first*: a
> classe sem prefixo vale para o celular, e `sm:` (640 px), `md:` (768 px) e `lg:` (1024 px) valem dali
> para cima. Por exemplo, uma grade com `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`, e o menu que vira
> botão no celular com `md:hidden`.
>
> Na **arquitetura**, não apliquei a Clean Architecture completa; apliquei a ideia principal dela, separar
> responsabilidades: `pages` são as telas, `components` são as peças visuais, `services` faz as chamadas à
> API e `contexts` e `hooks` guardam o estado compartilhado. Assim a tela não sabe como o dado é buscado.
>
> Por fim, **usei IA**, o Claude Code, que escreveu boa parte do código. Passei o contexto e os
> parâmetros: [o enunciado de cada entregável, as regras do projeto num arquivo de instruções
> (`AGENTS.md`) e o que eu queria em cada tela]. Depois revisei o resultado, rodei o build e o lint e pedi
> ajustes, como [um ajuste real que você pediu].

> **Antes da defesa, confira o último parágrafo.** Os colchetes são o que eu não sei de você. O histórico
> do Git mostra as 8 entregas entrando num único commit em 01/12, então a banca pode perguntar. Fale a
> verdade e saiba explicar o código que mostrar.

### Se pedirem prova no código

| Assunto | Onde mostrar |
|---|---|
| Design system | `entrega2-design-system-tailwind/src/components/`: `Button`, `Alert`, `Badge`, `Card`, `Input` |
| Variações por props | `entrega2/.../Button.jsx`: objetos `variantes` (primary, secondary, danger) e `tamanhos` (sm, md, lg) |
| Classes inteiras | `entrega2/.../Alert.jsx`: objeto `estilos` com nomes completos (comentário explica o porquê) |
| Breakpoints | `entrega8/src/components/Header.jsx` (`md:hidden`, `md:flex`); grades em `pages/Pokemons.jsx` |
| Arquitetura | `entrega8/src/`: `pages`, `components`, `services/api.js`, `contexts`, `hooks` |
| Lifting state up | `entrega4-gerenciador-tarefas/src/App.jsx`: o estado das tarefas vive no pai |
| Efeito com limpeza | `entrega4/.../Cronometro.jsx`: `setInterval` e `clearInterval` no retorno |

### Continuações prováveis

- **Por que não `` `bg-${cor}-600` ``?** O Tailwind lê o código como texto e só gera classes escritas por inteiro. A classe montada com variável não existe no CSS final. (A dica do Entregável 2 sugere isso, mas a Aula 2 avisa que não funciona.)
- **O que falta no design system?** Tokens próprios de cor e espaçamento no `tailwind.config.js`, documentação dos componentes e um catálogo, como o Storybook.
- **Clean Architecture de verdade?** Camadas (entidades, casos de uso, adaptadores, infraestrutura), com dependência apontando para dentro. Para um front-end pequeno, seria demais.
- **Como você pedia à IA?** Contexto, objetivo, regras e restrições, revisão do resultado e novo pedido.
- **O que é seu?** As decisões (o que cada tela faz, as regras) e o que você consegue explicar no código. Não diga que escreveu tudo à mão.

---

## 🟢 Básico

**1. O que é React?** ⭐
Uma biblioteca JavaScript para construir interfaces com componentes. Você descreve como a tela deve ficar
para cada estado, e o React atualiza só o que mudou.

**2. O que é um componente?** ⭐
Uma função com nome em letra maiúscula que devolve JSX. É escrita uma vez e reutilizada, como uma peça de
LEGO.

**3. O que é JSX?** ⭐
Uma sintaxe parecida com HTML dentro do JavaScript. Vira chamadas de função antes de ir para o navegador.
Diferenças: `className` no lugar de `class`, `htmlFor` no lugar de `for`, e um único elemento raiz.

**4. O que são props?** ⭐
Os dados que o componente pai passa para o filho, como os argumentos de uma função. O filho só lê, não
altera.

**5. O que é estado?** ⭐
A memória do componente: um valor que, quando muda, faz o React desenhar a tela de novo.

**6. O que é o Tailwind?** ⭐
Um framework de CSS com classes utilitárias prontas, como `p-4` (espaço interno) e `text-xl` (tamanho do
texto). Você estiliza direto no JSX, sem escrever um arquivo CSS para cada coisa.

**7. O que é o Vite?** ⭐
A ferramenta que cria e roda o projeto: servidor de desenvolvimento rápido e o `npm run build`, que gera
os arquivos finais em `dist`.

---

## 🟡 Intermediário

**8. Diferença entre props e estado?** ⭐
Props vêm de fora e são só leitura. Estado é interno e muda com o tempo. Um valor que o pai controla é
prop; um que o próprio componente controla é estado.

**9. O que é o Virtual DOM?** ⭐
Uma cópia leve da página que o React mantém na memória. Quando o estado muda, ele compara a versão nova
com a anterior (reconciliação) e altera no navegador só o que mudou.

**10. Declarativo × imperativo?** ⭐
Imperativo é dizer cada passo: pegue o elemento, mude o texto. Declarativo é dizer o resultado: para esse
estado, a tela é assim. O React é declarativo.

**11. Por que `onClick={salvar}` e não `onClick={salvar()}`?** ⭐
Com parênteses, a função roda na hora em que a tela é desenhada. Sem, você entrega a função para o React
chamar no clique. Para passar argumento: `onClick={() => remover(id)}`.

**12. O que é um formulário controlado?** ⭐
O campo mostra o valor do estado (`value`) e cada tecla atualiza o estado (`onChange`). O React vira a
fonte única da verdade. No envio, `e.preventDefault()` impede a página de recarregar.

**13. Por que a lista precisa de `key`?** ⭐
Para o React saber qual item é qual entre uma renderização e outra. Use um id estável, não a posição: com
o índice, remover um item pode trocar os dados de lugar.

**14. Por que não alterar o estado direto (`lista.push`)?** ⭐
Porque o React compara a referência: se é o mesmo array, ele acha que nada mudou e não redesenha. Crie um
novo: `[...lista, novo]` para adicionar, `filter` para remover, `map` para editar.

**15. O que é `useEffect`?** ⭐
Um gancho para efeitos colaterais, coisas fora do desenho da tela: buscar dados, timer, mudar o título da
aba. Roda depois que a tela aparece.

**16. Para que serve o array de dependências?** ⭐
Diz quando o efeito roda de novo. `[]`: só ao aparecer. `[id]`: sempre que `id` mudar. Sem o array: a
cada renderização.

**17. O que é lifting state up?** ⭐
Subir o estado para o pai comum de dois componentes que precisam dele. O dado desce por props e as
mudanças sobem por funções passadas em props.

**18. O que é uma SPA?** ⭐
*Single Page Application*: o navegador carrega uma página só, e o JavaScript troca o conteúdo conforme o
endereço, sem recarregar. O React Router faz essa troca.

**19. Mobile first no Tailwind?** ⭐
A classe sem prefixo vale para todas as telas, começando pelo celular. `md:` e `lg:` mudam o layout dali
para cima.

---

## 🔴 Técnico e específico

**20. O que é a função de limpeza (cleanup) do `useEffect`?** ⭐
A função que o efeito devolve. Roda quando o componente sai da tela ou antes de o efeito rodar de novo.
Serve para parar um timer (`clearInterval`) ou cancelar uma requisição (`AbortController`).

**21. Por que conferir `response.ok` no `fetch`?** ⭐
O `fetch` só falha em erro de rede. Um 404 ou 500 chega como resposta normal; o `ok` diz se o status
está entre 200 e 299.

**22. Quais estados de tela uma busca à API precisa tratar?** ⭐
Carregando, erro, vazio e sucesso. Sem isso, o usuário vê uma tela em branco e não sabe o que aconteceu.

**23. O que é a Context API?** ⭐
Um jeito de compartilhar um valor (tema, usuário, favoritos) com muitos componentes sem passar por props
em cada nível. Resolve o *prop drilling*.

**24. O que é prop drilling?**
Passar uma prop por vários componentes que não usam o valor só para ela chegar lá embaixo. Context ou um
gerenciador de estado evitam isso.

**25. Por que a SPA dá 404 ao recarregar uma rota no servidor?** ⭐
O servidor procura um arquivo `/item/5`, que não existe. A solução é o *fallback*: mandar toda rota para
o `index.html` (na Netlify, `/* /index.html 200` no `_redirects`), e o React Router resolve.

**26. Por que `` className={`bg-${cor}-500`} `` não funciona no Tailwind?**
O Tailwind gera o CSS lendo o código como texto. Uma classe montada em tempo de execução não aparece
inteira, então não é gerada. Use um objeto com os nomes completos.

**27. Componente com e sem estado?**
Sem estado só recebe props e desenha, como um card. Com estado guarda algo que muda, como um campo de
busca. Bom padrão: poucos com estado, muitos sem.

**28. Webpack × Vite?**
Os dois empacotam o código para o navegador. O curso do Coursera cita o Webpack; os projetos usam Vite,
que é mais rápido no desenvolvimento porque serve os módulos sem empacotar tudo antes.

**29. O que é um hook?**
Uma função que começa com `use` e dá recursos do React a um componente de função: `useState`,
`useEffect`, `useContext`. Só pode ser chamada no topo do componente, nunca dentro de `if` ou laço.

**30. `&&` na renderização: qual é a pegadinha?**
`{lista.length && <Lista />}` mostra um `0` na tela quando a lista está vazia. Use
`lista.length > 0 && …` ou um ternário.

---

## Perguntas sobre o projeto (De olho no deputado) e o processo

**31. Que problema o seu projeto resolve?** ⭐
Cada deputado federal tem uma cota para gastos do mandato, e as notas são públicas, mas difíceis de ler.
O app mostra, por deputado, quanto ele gastou no ano, mês a mês, em quê, com quem, e compara com a média
do estado.

**32. Onde estão componentes, estado e efeitos nele?** ⭐
Componentes: `CardDeputado`, `GraficoMensal`, `ListaCategorias`, `ComparacaoEstado`, `Cartao`. Estado: os
filtros (estado, nome e partido, guardados na URL) e os deputados acompanhados (Context). Efeitos: o hook
`useCarregar` busca a lista e as despesas e cancela a busca antiga com `AbortController`.

**33. De onde vêm os dados?**
Da API de Dados Abertos da Câmara, gratuita e sem chave. Só `services/camara.js` conhece as URLs; as
páginas chamam funções como `listarDeputados` e `listarDespesas`.

**34. Como você calcula o total?**
Uma função pura, `resumirDespesas`, soma valor do documento menos a glosa. Passagem com valor negativo é
crédito de bilhete e desconta. Conferi o resultado com um script Python separado e os números bateram.

**35. Por que os filtros ficam na URL?**
Com `useSearchParams`, o estado do filtro vira parte do endereço: dá para voltar, recarregar e mandar o
link já filtrado. A busca ignora acentos.

**36. O que acontece se a pessoa troca de ano antes de carregar?**
A limpeza do `useEffect` chama `abort()`, então a resposta antiga é descartada. O "carregando" é derivado:
está carregando enquanto o resultado guardado for de outra chave.

**37. E se a API recusar os pedidos?**
Para comparar com o estado, busco as despesas de todos os deputados, e a Câmara limita pedidos seguidos
(erro 429). Por isso há uma fila com no máximo 3 pedidos ao mesmo tempo e nova tentativa com espera
crescente.

**38. Como você testou?** ⭐
Responda a verdade: 6 testes automáticos das somas (`npm test`, com `node:test`), lint e build, e
conferência manual no navegador com 390 e 1280 px. Os componentes não têm teste automático, e não testei
num celular de verdade. A comparação foi testada com o Piauí; estados grandes não.

**39. Como o projeto vai ao ar?** ⭐
No GitHub Pages, pelo GitHub Actions: a cada push na `main`, o CI roda testes, lint e build e publica em
`/ads-2-semestre/de-olho-no-deputado/`. O Pages não conhece rotas de SPA, então um `404.html` devolve o
endereço para o app, que restaura a rota. O QR do último slide abre o app.

**40. Gastar acima da média é errado?**
Não necessariamente: quem mora longe de Brasília gasta mais com passagem. O app mostra o dado; a página
Sobre explica os limites.

**41. Você usou inteligência artificial?**
Responda a verdade, com o último parágrafo da fala única. O De olho no deputado também foi escrito com o
Claude Code: você escolheu o tema entre opções propostas pela IA. Antes da defesa, abra `Deputado.jsx`,
`hooks/useCarregar.js` e `lib/despesas.js` e saiba explicar um componente, um estado e um efeito.

**42. O que o curso do Coursera cobrou e você não praticou nas entregas?**
Áudio e vídeo em componentes e imagens importadas como arquivo. A calculadora do curso foi feita no
laboratório do Coursera e não está no repositório.

---

## Se a pergunta fugir do que você sabe

> "Essa parte eu não aprofundei. O que eu sei é [o que você sabe]."

E evite chutar um termo técnico que você não consegue explicar: a banca pode pedir o próximo passo.
