# Recomendações do LinkedIn na página única (P-020) · 2026-12-03 · impl/recomendacoes · PR on GitHub
Pedido do dono: "adicione um campo de recomendações" com duas recomendações do LinkedIn. Virou a seção "Recomendações" / "Recommendations" (`#recommendations`) entre o Currículo e os Projetos, sem item no menu: dois cartões com o texto, o nome, a linha de cargo do LinkedIn, "trabalhou com Walter no mesmo time" e o mês. Em português o texto é o original; em inglês é tradução, com o aviso "Translated from Portuguese." em cada cartão.
Lanes: nenhuma (tarefa pequena, feita pelo orquestrador): `recomendacoes-1` (22418f9, conteúdo), `recomendacoes-2` (b82ef39, seção), `recomendacoes-3` (f418c2e, `llms.txt`).

## Errors
- Suíte vermelha no meio do item 2 (3 testes): o `<footer>` de cada cartão conta como `contentinfo` no Testing Library, e `src/case-modal.test.jsx` e `src/single-page-dedupe.test.jsx` acham o rodapé do site por esse papel. Trocado por `div.recommendation__by` antes do commit; o plano pedia `footer`.
- Na ponta (f418c2e): `npm test` 576 de 576, `npm run lint`, `npm run build` e `npm run check:dist` verdes. Sem conflito de merge.

## Open items
- **Tradução para o inglês (dono, no PR):** os 4 parágrafos `en` de `src/content/recommendations.js` são tradução do Claude; o dono escolheu revisá-los no PR. Mudar um deles pede a mesma mudança no literal de `src/recommendations-content.test.jsx`.
- **Aviso a quem recomendou (dono):** o dono respondeu que publica com nome completo e linha de cargo; se o Matheus e a Joana foram avisados não foi registrado.
- **Conferência visual parcial:** 4 das 8 combinações de tamanho, tema e idioma foram vistas (ver § QA); faltam 1440 claro pt, 1440 escuro en, 390 claro en e 390 escuro pt.
- **Slug:** a execução usou `recomendacoes`; o da pendência era `depoimentos`. Sem efeito no código.
- Decisões tomadas sem o dono: nenhuma (as cinco perguntas do plano foram respondidas por ele).

## Consultations
— (no consultation)

## QA
QA final (`impl-qa`, modo final com os quatro portões) na ponta f418c2e: estado DONE, nenhum achado crítico, alto ou médio.

| Id | Type | Severity | Where | Evidence | Outcome |
|---|---|---|---|---|---|
| QA-final-01 | product judgment | low | `src/content/recommendations.js:20` | o texto original da Joana cita "Banco BTG Pactual"; a decisão do dono só tira a linha de empresa do cartão | registrado: é o texto original, e a data "11/2024" ao lado mantém o "atualmente" verdadeiro |
| QA-final-02 | missing test | low | conferência visual | o QA não rodou a conferência no navegador | feito pelo orquestrador (abaixo) |

Conferência visual do orquestrador (vite na porta 3100, Chromium por CDP, `/#recommendations` aberto direto, medido depois de `document.fonts.ready`):

| Tamanho · tema · idioma | Topo da seção | Rolagem lateral | Cartões | Linha de cargo da Joana | Item do menu marcado |
|---|---|---|---|---|---|
| 1440x900 · escuro · pt | 80px (cabeçalho de 61px) | não | 2 colunas, mesma altura | 2 linhas | nenhum |
| 1440x900 · claro · en | 80px | não | 2 colunas, mesma altura, 2 avisos de tradução | 2 linhas | nenhum |
| 390x844 · escuro · en | 80px | não | 1 coluna | 3 linhas | nenhum |
| 390x844 · claro · pt | 80px | não | 1 coluna | 3 linhas | nenhum |

## Problems found
- `pending/decisoes/dados.js` (fora do git) estava desatualizado: 21 das 80 perguntas eram de pendências já fora de `pending/`. Podado nesta sessão; a linha nova em perfil § Closing docs pede a poda a cada fechamento.

## Cost
| Agent | Model | Requests | Input | Cache write | Cache read | Output | Share |
|---|---|---|---|---|---|---|---|
| orchestrator (main session) | claude-fable-5-2 | 71 | 148 | 284413 | 12247434 | 71133 | 76% |
| wh:impl-enrich · Enrich recomendacoes task | claude-fable-5-2 | 20 | 42 | 131744 | 1667037 | 30568 | 21% |
| wh:impl-qa · Final QA recomendacoes | claude-sonnet-5-5 | 15 | 30 | 36061 | 407345 | 4257 | 4% |
| Total | | 106 | 220 | 452218 | 14321816 | 105958 | 100% |

O agente mais pesado é o orquestrador. A linha dele soma a sessão inteira, que antes desta tarefa já tinha a análise do site e a revisão das pendências; medido antes do fechamento (relatório, docs e PR ficam de fora).

## Consolidated retro
| # | Severity | Category | Evidence (lanes) | Proposal | Who applies |
|---|---|---|---|---|---|
| 1 | high | Steering doc | orchestrator: o QA final (`impl-qa`, modo final, sonnet) terminou `DONE` sem rodar a conferência visual ("não conferida", QA-final-02), numa tarefa cuja única mudança é uma seção nova na tela. O orquestrador subiu o vite na 3100 e dirigiu o Chromium por CDP (4 combinações) antes do PR. | `agents/impl-qa.md` (modo final): com `Touched areas` diferente de "none" e perfil § Visual or e2e QA, conferência visual não rodada é estado `PARTIAL`, nunca `DONE`. E perfil § Models: QA final de tarefa com mudança visível = `opus`. | dono (plugin wh); linha do perfil: **applied** |
| 2 | medium | Code standard | orchestrator: o plano pôs um `<footer>` em cada `<article>`. O Testing Library o conta como `contentinfo`; `getByRole('contentinfo')` achou 3 e quebrou `src/case-modal.test.jsx` (2 testes) e `src/single-page-dedupe.test.jsx` (1). Só apareceu no `npm test` inteiro, não no Aceite do item. | perfil § Tests: linha sobre `<footer>`/`<header>` dentro de `article` ou `section`. | repo: **applied** |
| 3 | medium | Automatic check | orchestrator: `pending/decisoes/dados.js` estava desatualizado (21 de 80 perguntas de pendências já fora de `pending/`; `fonte` dizia "61 arquivos"). Nada o poda quando uma pendência sai. | perfil § Closing docs: tirar de `dados.js` as perguntas da pendência que sai. | repo: **applied** |
| 4 | medium | Tool economy | orchestrator: o pedido veio em texto, mas uma pendência aberta (P-020) já o descrevia. Para pular o estruturador, o orquestrador acrescentou o material do dono à P-020 à mão e chamou `intake.sh` com o id; a skill não descreve esse caminho. | `skills/implementation/SKILL.md` fase 1: pedido em texto que cumpre uma pendência aberta = acrescentar as palavras do dono a ela (`## Material do dono (<data>)`) e fazer o intake pelo id. | dono (plugin wh) |
| 5 | low | Steering doc | orchestrator: a rota leve da fase 1 oferece `/wh:quick`, mas `wh:quick` não está na lista de skills da sessão: o orquestrador não consegue chamá-la e o dono tem de colar o comando. | Expor `wh:quick` ao modelo, ou deixar a fase 1 fazer inline a troca de um texto quando o dono pediu pela rota padrão. | dono (plugin wh) |
| 6 | low | Steering doc | orchestrator: `intake.sh` e `impl_env.sh <slug>` foram encadeados numa chamada só, e o slug (`recomendacoes`) foi digitado antes de ler `SLUG=depoimentos`. | `skills/implementation/SKILL.md` fase 1, passo 3: chamada separada, depois de ler `SLUG=`. | dono (plugin wh) |
