# Profile of /wh:implementation

## Commands
build: `npm run build` [package.json]
suite: `npm test` [package.json]
typecheck: `npm run lint` [package.json]
service: `npx vite --port <port> --strictPort` [vite.config.js]
health: `curl -sf -o /dev/null http://localhost:<port>` [vite.config.js]

## Build
`npm run build` (sem warning novo = verde; veredito = exit code, sem pipe) [package.json]

## Tests
Área: `npx vitest run <filtro>` [package.json]
Aceite com arquivo de teste novo: `test -f <arquivo> && npx vitest run <arquivos>` (filtro inexistente não é erro no Vitest: sai 0 se outro filtro casar) [retro ajustes-sessao]
Suíte: `npm test` (veredito = exit code, sem pipe; só para ler: `npm test 2>&1 | tail -30`) [package.json]
Arquivo lido com `node:fs` no Vitest: `resolve(process.cwd(), '<caminho>')` (`import.meta.url` não é `file:` no jsdom) [retro 2026-11-11]
Aceite de item = teste Vitest + Testing Library do componente/página tocado; teste novo quando não há [owner]
Testes de conteúdo comparam listas e contagens por literal: antes de fechar `Owns:`, `git grep` do valor antigo e do símbolo exportado cujo conteúdo muda (ex.: `unlistedProjects`) em `src/*.test.jsx` [retro pendencias, pending-002-095]
jsdom não aplica CSS: bloco com `hidden` e `display` próprio precisa de `[hidden] { display: none }`; `global.css` é importado antes do `App`, então o CSS do componente vence empates com as classes comuns (`src/css-order.test.jsx`) [retro pendencias, pending-002-095]
Todo arquivo de teste roda em jsdom (`src/test/setup.js` usa `window`): `// @vitest-environment node` falha; trabalho de Node vai por `execFileSync` [retro pending-002-095]
Largura de media query = largura de `.site` (`cqi`) + 15px da barra de rolagem no Chromium desktop; medir no navegador antes de fixar um limite [retro pending-002-095]
No jsdom, `scrollWidth`/`clientWidth` ficam em `Element.prototype`: simular ali e restaurar o descritor [retro pending-002-095]
jsdom ignora `inert`, foco do navegador, carga de fontes e reflow: foco ao fechar modal, ordem de Tab, âncora durante a troca de fontes e rolagem com mudança de barra (390px) se conferem no Chromium (`cdp.mjs`), e o Aceite afirma `document.activeElement` explicitamente [retro inicio-para-rh]
Largura de texto no Chromium não é linear no tamanho da fonte (salta a cada .5px): conferir um `clamp` calculado no limite onde a grade muda, ±1px [retro inicio-para-rh]
Renomear tag JSX por `sed`: depois, `grep '</\?hN'` no arquivo (o fechamento em outra linha quebra a suíte inteira) [retro inicio-para-rh]
Valores de dentro de um teste: escrever JSON em `.impl/<slug>/proto/`; o stdout do `npx vitest` chega condensado [retro inicio-para-rh]
Suíte vermelha só com "Test timed out" com a máquina carregada (lanes em paralelo): repetir uma vez antes de tratar como falha; `testTimeout` é 15 s em `vite.config.js` [retro pending-002-123]
Antes de fechar `Owns:`: `git grep` em `src/*.test.jsx` dos valores renderizados que o item muda (rótulos de menu, ordem, texto que um dado novo duplica) e da saída das funções derivadas (`sitemapRoutes`, `redirectRoutes`) [retro pending-002-123]
Item de conteúdo (`src/content/*.js`): `npm test` inteiro antes do commit (~25 s), não só os testes da área [retro pending-002-123]
Limite pela largura do site: preferir `@container` em `.site` (já `container-type: inline-size`) à media query com +15px [retro pending-002-123]
Rolagem no Chromium: medir depois de `document.fonts.status === 'loaded'`; código de reancoragem se confere também com `*{overflow-anchor:none}` injetado (a ancoragem nativa esconde o caminho do código) [retro pending-002-123]
`<footer>`/`<header>` dentro de `article` ou `section` conta como `contentinfo`/`banner` no Testing Library: os testes acham o rodapé e o cabeçalho do site pelo papel; usar `div` [retro recomendacoes]

## Checks
`npm run lint` — por item e no QA final [package.json]

## Disposable service
Cliente: `npx vite --port <porta> --strictPort` (health: `curl -s -o /dev/null -w "%{http_code}" http://localhost:<porta>` = `200`; parar: `pkill -f "[v]ite --port <porta>"`) [vite.config.js]
Sem API nem banco [owner]

## Contract
— (sem API, DTO ou formato persistido; só frontend) [owner]

## Union files
`src/i18n/strings.js` `src/content/projects.js` (só acrescentar chaves e campos; apagar ou editar só quando o arquivo de lane manda, com WARNING no board) [retro 2026-11-11, inicio-para-rh]

## Protected files
`CLAUDE.md` `.claude/profile/*` `.claude/agents/*` `docs/features/*` `docs/GLOSSARIO.md` [inferred]

## Enricher reading
Sempre: `CLAUDE.md` [CLAUDE.md]
Quando a tarefa toca uma área: o arquivo de `_common § Docs` correspondente [inferred]

## Visual or e2e QA
Posição de rolagem com clique: `cdp.mjs` `click` rola o alvo para a vista (no cabeçalho fixo, rola a página); usar `{"eval": "document.querySelector(…).click()"}` [retro pending-002-123]
Hidratação só aparece no HTML pré-renderizado: `npm run build` e `npx vite preview --port <porta de QA> --strictPort` [retro pending-002-123]
Print de elemento: rolar até ele e esperar o fim do fade de entrada (opacidade 1) antes do `shot` [retro pending-002-123]
Print headless do Chromium (`_common § Toolchain`) contra o serviço descartável, desktop `1440x900` e mobile `390x844`, temas claro e escuro [inferred]
Cada rota tocada × os dois tamanhos × os dois temas; combinação não rodada vai ao relatório como "não conferida" [retro pendencias-site]
Medir posições antes do print de página inteira (o print muda o layout); print por área tocada (seletor), página inteira só como arquivo [retro pendencias]
Dois prints do mesmo código diferem nas áreas animadas (pulso do cabeçalho, diagrama de arquitetura): comparar antes/depois contra dois "antes" [retro pending-002-095]
Comparar com a base: `git archive <base>` para o scratchpad, link simbólico de `node_modules` e `vite` na próxima porta de QA [retro pending-002-095]
Correção no navegador se confere na primeira interação de uma sessão fria (nova execução do `cdp.mjs`), não só depois de outro abrir/fechar [retro inicio-para-rh]
Foco perdido: registrar `focusin`/`focusout` com `new Error().stack` e `relatedTarget`; pilha vazia = o navegador tirou o foco (`inert`) [retro inicio-para-rh]
Menu de âncoras: varrer a página inteira de cima a baixo e listar as transições do item ativo (seção sem item de menu incluída) [retro inicio-para-rh]

## Closing docs
Changelog: — · Status de features: — · Pendências do dono: `pending/` (mover concluídas para `pending/done/`) · Mapa de features: `/wh:feature-docs` [inferred]
Pendência que sai de `pending/`: tirar as perguntas dela de `pending/decisoes/dados.js` e atualizar `gerado` [retro recomendacoes]

## Report
`docs/relatorios/<data>-<slug>.md` [skill default]

## Models
QA final de tarefa com mudança visível (seção, layout, texto de tela): `opus`; o resto no padrão da skill [retro recomendacoes]

## Worktree commands
Versão antiga de um arquivo: `git -C <wt> grep -n <padrão> <rev> -- <arquivo>` ou `git show <rev>:<arquivo> | sed -n '<a>,<b>p'`; `git show <rev>:<arquivo>` inteiro custa contexto [retro pending-002-123]
O worktree não tem `node_modules`: `npx vitest` e `npm run lint` resolvem pelo do clone; `npm run build` também roda (medido 2026-11-10) [enricher retro]
`git -C` recebe o caminho absoluto do worktree, nunca `.` (o guard recusa) [retro ajustes-sessao]
