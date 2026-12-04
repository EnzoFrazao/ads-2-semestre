---
id: core
contract_status: draft
implementation_status: partial
last_verified: 2026-12-03
last_verified_ref: working-tree
---

# Painel de BI das duas lojas

## Finalidade e limites

Dar ao dono e aos gerentes uma visão única de faturamento, desperdício e CMV, vendas, estoque,
entrega e produção das duas lojas, sem depender de relatório enviado por terceiros. O que existe
hoje é um **protótipo com dados fictícios**; não há integração com os sistemas reais.

## Atores, permissões, entradas e resultados

- Dono e gerentes consultam; não há login nem perfis neste protótipo.
- Entradas: filtros de loja (todas, Holandeses, Renascença) e período (7 dias, 4, 13 semanas, 12 meses).
- Resultados: indicadores, gráficos, sinais amarelo e vermelho, exportação em CSV, impressão em PDF e o resumo do dia (copiar texto ou imprimir).

## Contrato comportamental e critérios de aceite

- O tempo de entrega é medido do pedido cair na central até o motoboy sair (despacho); a meta é de 15 min.
- O tempo até o cliente só pode ser exibido para pedidos com motoboy do iFood; o painel mostra a cobertura, nunca uma estimativa para os demais.
- A aba Produção (KDS) mostra o tempo por etapa (montagem, forno, corte e caixa, despacho) com meta por etapa cuja soma é a meta de despacho.
- No topo da aba há uma planta ilustrativa da cozinha, vista de cima (SVG), com o tempo de cada estação colorido pelo nível, o gargalo destacado e uma pizza animada que para em cada estação na proporção do tempo. Cenários: média do período, sextas e o pior dia fora do padrão (que sugere conferir o KDS). Abaixo de 900 px vira uma lista. Não tem medidas reais.
- A análise de produção é por etapa e dia da semana, nunca por pessoa.
- Só os Holandeses têm dados de etapa; quando a Renascença está selecionada, a aba avisa e mostra os Holandeses.
- Dias em que o despacho passa de 1,6 vez a mediana de 90 dias da loja aparecem como "fora do padrão", com a recomendação de checar o equipamento do KDS antes de cobrar a equipe, e geram um sinal de atenção.
- Os dados do iFood têm até 48 h de defasagem e isso é avisado na tela.
- A carga é diária. Com a última carga há mais de 26 h o topo mostra aviso de atenção e, acima de 50 h, crítico; a data e a defasagem aparecem no cabeçalho. A tela Dados e carga tem botões que só simulam a passagem do tempo.
- Quando o tempo até o despacho passa da meta, a planta da cozinha mostra um alerta com a etapa que mais atrasa; estações muito acima da meta piscam.
- A Visão geral compara cada um dos últimos 7 dias com o mesmo dia da semana anterior (tempo de despacho) e mostra o placar entre as lojas (indicadores em que cada uma está melhor).
- A aba Vendas e mix tem o mapa de calor de pedidos por dia e horário (18h a 23h); a distribuição por hora é fictícia.
- A aba Estoque lista os itens com divergência crescente em 3 contagens seguidas, nunca por pessoa.
- O resumo do dia (botão no topo) traz o último dia fechado, a variação contra o mesmo dia da semana anterior e os 3 sinais mais graves.
- O selo SUPER do iFood é avaliado por nota (mínimo 4,7), cancelamento (abaixo de 1%) e taxa de acordo (abaixo de 2,5%).
- O CMV aceito é de 28% a 32%; fora disso gera sinal.
- O CMV aparece sempre em percentual e em reais (custo da mercadoria no mesmo recorte): indicadores, faixa por loja, placar entre lojas, sinais, resumo do dia, Chef Hut e CSV. A faixa e o placar julgam só o percentual.

## Invariantes e regras de negócio

- Todos os números do protótipo são determinísticos (semente fixa) e os mesmos em todas as telas, nos alertas e no Chef Hut.
- A soma das metas por etapa é igual a `META_ENTREGA`; o módulo falha ao carregar se isso deixar de valer.
- A Renascença exige no mínimo 10 motoboys de sexta a domingo.

## Estado atual e lacunas

Implementado como protótipo: as 8 abas, filtros, alertas, exportação, tema, Chef Hut simulado, modo apresentação, resumo do dia, aviso de dados desatualizados, comparativo semanal, placar entre lojas, mapa de pico de pedidos e divergência crescente de estoque.
Lacunas: nenhuma integração real (a fonte será planilha e API de banco de dados), carga de planilha só
demonstrativa, sem login, sem testes automatizados, sem tempo até o cliente para a cooperativa, sem KDS na
Renascença. Não há decisão de negócio aberta; as fechadas estão em [open-decisions.md](../open-decisions.md).

## Evidências de implementação e teste

- Implementação: `src/data/daily.js`, `src/data/kds.js`, `src/data/alertas.js`, `src/data/frescor.js`, `src/sections/ProducaoKds.jsx`, `src/sections/EntregaIfood.jsx`, `src/components/{PlantaKds,ComparativoSemana,PicoPedidos,DivergenciaCrescente,ResumoDiario,AvisoDados}.jsx`.
- Gate executável: `npm run build`. Não há teste automatizado de comportamento; ver [testing.md](../testing.md).

## Relações

- Decisões `P-001` a `P-005` (todas resolvidas), em [open-decisions.md](../open-decisions.md).
- ADR relacionado: nenhum.
