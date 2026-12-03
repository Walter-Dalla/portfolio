---
aliases: [AI, Como trabalho com IA, AiPage, AiTeaser]
---

# Como trabalho com IA

Página própria em `/ai` (`AiPage`, que desenha `Ai standalone` dentro de `section#ai`) que reúne o que já está escrito sobre IA no site: os bullets de IA do currículo, o wh-harness e o parágrafo "feito com IA" de cada projeto. Texto próprio: o `lede` e os parágrafos do harness (`aiPage.harness`). Com `standalone`, o título é o `h1` da página e os de dentro sobem um nível (`h2` nas partes, `h3` nos cartões); o `document.title` é o `aiTitle` + " — Walter Dalla" (`usePageTitle`). Na página única, a seção `#ai` (entre Projetos e Contato) mostra só a chamada (`AiTeaser`): título em `h2`, o `lede` e o link "ver como trabalho com IA →" para `/ai`. Em `SECTIONS` a seção tem `page: '/ai'` e `paths: []` (nenhum caminho antigo redireciona para `/#ai`).

- Seções: (01) no trabalho, os bullets de `experiences` com `ai: true`, agrupados por vínculo (a empresa aparece uma vez, com seus bullets embaixo); (02) o harness, `summary` do wh-harness + os parágrafos de `aiPage.harness` (uso em todos os projetos atuais; arquitetura primeiro, código pela IA) — o `ai` do wh-harness fica só na página do projeto; (03) nos projetos, um cartão por projeto com `ai`, na ordem de `aiPage.order` (projeto fora da ordem entra no fim; o portfólio, em `unlistedProjects`, não tem cartão).
- O `lede` é uma frase de `about.js`; um teste exige que continue contida no parágrafo de origem.
- Um caso aberto a partir de `/ai` abre como modal sobre a página única (a rota `/projects/:slug` é filha de `/`), e fechar leva a `/#projects`, não de volta a `/ai` (item aberto P-124).

## Símbolos de entrada

`AiPage` (`src/pages/AiPage.jsx`, rota `ai` em `src/App.jsx`), `Ai` (`src/pages/Ai.jsx`, prop `standalone`), `AiTeaser` (`src/pages/AiTeaser.jsx`), `aiPage` (`src/content/ai.js`), `projects[].ai`, `experiences[].bullets[].ai`. Seção `ai` em `SECTIONS` (com `page`), item `navAi` em `NAV_ITEMS` (leva a `/ai`), rota `/ai` em `STATIC_ROUTES` (`src/seo.js`) e entrada `https://walterdalla.uk/ai` em `public/llms.txt`.

## Interações

- [projetos.md](projetos.md): lê o `ai` de cada projeto e liga para o estudo de caso (modal).
- [curriculo.md](curriculo.md): lê os bullets com `ai: true` (o `Resume` ignora a flag; bullet com `aiOnly: true` aparece só na página IA, o `Position` o pula).
- [layout.md](layout.md): item "IA" / "AI" no cabeçalho, depois de Projetos, que leva a `/ai` e só fica marcado nela (`aria-current="page"`); rolar pela chamada na página única não marca o item. Em `/ai` o rodapé mostra o bloco "Fale comigo".
- [seo.md](seo.md): `/ai` tem título e descrição próprios (descrição = `lede`), é canônica de si mesma, sai pré-renderizada em `dist/ai.html` e está no sitemap; a chamada sai dentro de `/`.
