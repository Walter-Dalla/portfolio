---
aliases: [SEO, pré-render, sitemap, robots, llms.txt, Open Graph]
---

# SEO e pré-render

O site é uma SPA de uma página só (`/`, seções por âncora), mais a página própria `/ai` (Como trabalho com IA) e os estudos de caso (`/projects/<slug>`, modal sobre `/`). O build gera um `.html` já renderizado por rota (em inglês, tema escuro) para buscadores e agentes de IA lerem o conteúdo sem executar JavaScript.

## Símbolos de entrada

`seoRoutes`, `sitemapRoutes`, `redirectRoutes`, `STATIC_ROUTES`, `shortDescription`, `SITE_URL` (`src/seo.js`); `render` (`src/entry-server.jsx`); `scripts/prerender.mjs`; gate de hidratação `canHydrate` (`src/hydrate.js`), chamado em `src/main.jsx` com `initialTheme()` (`src/theme/initial.js`).

## Como funciona

- `npm run build` = build do cliente + `vite build --ssr src/entry-server.jsx` + `node scripts/prerender.mjs`.
- O pré-render troca o bloco `<!-- seo:start -->…<!-- seo:end -->` de `index.html` por título, descrição, canonical e Open Graph da rota, e escreve `dist/<rota>.html` (`/` → `index.html`, `/ai` → `ai.html`, `/projects/<slug>` → `projects/<slug>.html`). `seoRoutes()` é `STATIC_ROUTES` (`/` e `/ai`) mais um caso por projeto; `/ai` é canônica de si mesma, com título `How I work with AI — Walter Dalla` e o `lede` de `aiPage` como descrição; a rota de caso tem `canonical: '/'` (aponta para a página única), mas mantém `og:url`, título, descrição e imagem (`cover`) próprios para a prévia do link compartilhado, e o HTML dela é a página única com o caso aberto como modal. `redirectRoutes()` dá um `.html` com o conteúdo e o `head` de `/` aos caminhos em inglês das antigas páginas: o primeiro `paths` de cada seção que tem caminho antigo (`/about.html`, `/resume.html`, `/projects.html`, `/contact.html`; a IA, com `paths: []`, fica de fora) e, depois deles, o primeiro de cada `LEGACY_REDIRECTS` (`/achievements.html`, que leva a `/#formacao`), para links antigos responderem 200; no cliente o app redireciona para a âncora (`/#resume`). `/conquistas` não tem `.html`: cai no `404.html` e o app redireciona. O GitHub Pages serve `/resume` a partir de `resume.html`.
- `dist/404.html` é o app renderizado em "Página não encontrada", com `noindex`; `dist/sitemap.xml` lista `/` e `/ai` (`sitemapRoutes()`, as rotas de `STATIC_ROUTES`); os casos têm `/` como canonical; a rota de projeto fora da lista é pré-renderizada com `<meta name="robots" content="noindex">`.
- `#root` recebe `data-route`. `main.jsx` só hidrata quando `canHydrate({ hasMarkup, route, path, lang, theme })` (`src/hydrate.js`) passa: há HTML pronto, a rota bate com a URL, o idioma inicial é inglês (`detectLang()`: escolha salva ou, sem ela, navegador fora do português) e o tema inicial é escuro (`initialTheme()`: escolha salva ou, sem ela, sistema fora do tema claro). Senão limpa e renderiza do zero.
- `public/robots.txt` libera tudo e aponta o sitemap; `public/llms.txt` resume o site para agentes de IA, organizado por seções, uma linha por entrada de `SECTIONS` (links `https://walterdalla.uk/#resume` etc.; a IA aponta para `https://walterdalla.uk/ai`); `index.html` traz JSON-LD `Person`; a imagem de compartilhamento `public/og.png` (1200×630) tem fonte em `scripts/og.html` (o comando para regerar está no comentário do topo). `npm run check:dist` (`scripts/check-dist.mjs`, passo do CI depois do build) falha se o `dist/` levar source map, caminho local, padrão de segredo, e-mail que não é o de `profile` ou pasta de trabalho local.

## Ao mudar o site

- Nova seção: adicione em `SECTIONS` (`src/components/sections.js`) e o componente em `SinglePage` (`SECTION_COMPONENTS`); menu, redirecionamento do caminho antigo e `.html` do caminho em inglês vêm dela. Caminho antigo que leva a uma âncora que não é seção: `LEGACY_REDIRECTS`. Rota pública nova fora da página única (como `/ai`): `STATIC_ROUTES` (`src/seo.js`), que também a põe no sitemap. Projetos entram sozinhos pelo `slug`.
- A descrição de `/` é o `pitch` do perfil (`STATIC_ROUTES`); a de cada caso é o `summary` do projeto. Na página única, só `SinglePage` define o `document.title` no cliente; `/ai` tem o seu (`AiPage`).
- Componente que leia `window`/`document` fora de `useEffect` quebra o pré-render (`src/seo.test.jsx` cobre a hidratação de cada rota).

## Interações

- [layout.md](layout.md): caminho antigo em português e rota desconhecida passam pelo `404.html`; o app redireciona os antigos para a âncora.
- [ia.md](ia.md): `/ai` é a única página própria além de `/`; entra em `STATIC_ROUTES`, no sitemap e no `llms.txt`.
- [tema-idioma.md](tema-idioma.md): preferências salvas decidem se o HTML pronto é hidratado ou descartado.
- [projetos.md](projetos.md): `cover` do projeto vira `og:image`; `summary`, a descrição; ambos valem para a rota do caso, não para o canonical.
- [arquitetura.md](arquitetura.md): o HTML de cada caso sai pré-renderizado com a arquitetura (diagrama, painel e stack já no HTML); não há rota `/architecture`.
- [recomendacoes.md](recomendacoes.md): a seção entra no HTML pré-renderizado de `/` com a tradução em inglês e tem uma linha no `llms.txt`.
