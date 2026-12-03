# Portfólio — Walter Dalla

Site de portfólio pessoal, só frontend (sem backend): SPA React 19 + Vite, tema escuro/claro, PT/EN.

## Onde mora cada coisa

- `index.html` — página raiz do Vite (fontes, tema salvo antes do primeiro paint).
- `src/main.jsx` — entrada; `src/App.jsx` — a página única, os redirecionamentos dos caminhos antigos e a rota do estudo de caso em modal (`react-router`).
- `src/pages/` — `SinglePage` (o site numa página) e uma seção por antiga página (Início, Sobre, Currículo, Projetos, Contato), as Recomendações (`Recommendations`), a IA (`AiPage` em `/ai`, `Ai`, e a chamada `AiTeaser` na página única), mais `ProjectDetail` e `NotFound`; cada uma com seu `.css`.
- `src/components/` — layout (`Header`, `Footer`, `Layout`) e peças comuns (`ProjectCard`, `Media`, `Tags`, `CaseModal`, `sections.js`).
- `src/content/` — todo o conteúdo do site, bilíngue `{ pt, en }`; `null` esconde o bloco.
- `src/i18n/` — idioma (`useI18n`) e textos de interface (`src/i18n/strings.js`).
- `src/theme/` — tema claro/escuro (`useTheme`).
- `src/styles/global.css` — tokens de cor do design e classes comuns.
- `src/test/` — setup do Vitest; testes em `src/*.test.jsx`.
- `public/` — favicon, `robots.txt`, `llms.txt` e PDFs do currículo (`public/cv/`).
- `src/seo.js`, `src/entry-server.jsx`, `scripts/prerender.mjs` — SEO: metadados por rota e pré-render no build.

## Construir e testar

- `npm install` — dependências (Node ≥ 22.12).
- `npm run dev` — servidor de desenvolvimento em http://localhost:3000.
- `npm run build` — build de produção em `dist/` (inclui pré-render, `404.html` e `sitemap.xml`).
- `npm run check:dist` — confere o `dist/` depois do build (`scripts/check-dist.mjs`; roda no CI).
- `npm run lint` — ESLint (`eslint.config.js`).
- `npm test` — Vitest (`vite.config.js`, ambiente jsdom).

## Docs

- `README.md` — visão geral e onde editar o conteúdo.
- `docs/GLOSSARIO.md` — termos do site ↔ código.
- `docs/features/README.md` — mapa de features; leia o arquivo da feature que a tarefa toca.
- `pending/` — pendências do dono, uma por arquivo `P-NNN-*.md` (local, fora do git; concluídas vão para `pending/done/`).
- `.github/workflows/ci.yml` — CI e deploy no GitHub Pages (push na `main`).
