# Sistema implementado

**Última verificação:** 2026-12-01  
**Referência:** `working-tree`

## Finalidade e unidade executável

Página estática da OxyCantina (cardápio com carrinho de uma cafeteria que entrega no Oxygeni Hub) para demonstração acadêmica. Executa só no navegador;
não há servidor, build nem dependências de execução.

## Stack e entrypoints

- HTML, CSS e JavaScript puros (scripts clássicos, sem módulos);
- `index.html`: entrada; carrega `dados.js`, `logica.js` e `app.js`, nessa ordem;
- `dados.js`: constantes globais `PRODUTOS` (12 itens fictícios, cada um com `foto` e `emoji`) e `LOCAIS_ENTREGA` (5 locais do Hub); exporta via `module.exports` no Node;
- `fotos/`: 12 JPG 720 × 540 do Unsplash (créditos em `fotos/CREDITOS.md`);
- `logica.js`: funções puras globais; exporta via `module.exports` quando executa no Node;
- `app.js`: eventos e DOM;
- Node 22+ só para `npm test`.

## Fronteiras e fluxo

`app.js` lê eventos, chama as funções de `logica.js` e redesenha a página. `logica.js` não acessa
DOM nem `localStorage`: recebe dados e devolve dados novos, sem alterar os de entrada.

## Estado, persistência e integrações

- Estado em memória: `carrinho` (lista de `{ id, qtd }`) e `filtro` (`categoria`, `busca`);
- o carrinho persiste em `localStorage`, chave `oxycantina:carrinho`; leitura passa por
  `lerCarrinhoSalvo`, que descarta dados inválidos; falha de armazenamento não interrompe o uso;
- não há integração externa.

## Publicação

- O app vai ao ar em `https://enzofrazao.github.io/ads-2-semestre/oxycantina/` pelo GitHub Pages;
- o workflow compartilhado `.github/workflows/ci-cd.yml` roda `npm test` do app e copia só
  `index.html`, `style.css`, `dados.js`, `logica.js`, `app.js` e `fotos/` para `/oxycantina/` do site;
- o Pages substitui o site inteiro a cada deploy; por isso o app entra nesse workflow, e não em
  um workflow próprio, que apagaria o painel e o protótipo Pizza Hut já publicados;
- o deploy acontece no push em `main` que altera a pasta do app.

## Restrições e lacunas

- O pedido finalizado não é enviado nem salvo: apenas mostra confirmação e esvazia o carrinho;
- o campo de local de entrega é mostrado/escondido por `app.js` (`atualizarCampoLocal`) e fica `required` só na entrega;
- não há suíte automatizada para a camada de DOM (ver `testing.md`).
