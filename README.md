# Portfólio — Walter Dalla

Site de portfólio de Walter Dalla Torre Neto: uma página só, com início, sobre, currículo, projetos (estudos de caso em modal, com a
arquitetura de cada sistema em diagrama interativo), uma chamada para a página "Como trabalho com IA" (`/ai`) e contato. Tema escuro/claro e idioma PT/EN. Só frontend: SPA estática.

Stack: React 19, React Router 8, Vite 8, Vitest + Testing Library, ESLint.

## Rodar

Requer Node ≥ 22.12.

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # testes (Vitest)
npm run lint      # ESLint
npm run build     # produção em dist/
npm run preview   # serve o build em http://localhost:4173
```

## Editar o conteúdo

Todo o texto do site mora em `src/content/` (conteúdo, `{ pt, en }`) e `src/i18n/strings.js`
(textos de interface). Campos `null` ou listas vazias não aparecem na página: preencha-os para
fazer o bloco surgir.

| O quê | Onde |
|---|---|
| Foto do retrato, disponibilidade, "Onde atuei", métricas, empresa PJ, PDFs do currículo | `src/content/profile.js` (arquivos em `public/`) |
| Experiências, habilidades, formação, idiomas e cursos | `src/content/experiences.js` |
| Projetos, capas, estudos de caso, galeria, resumo, decisões, stack por camada, números da ficha | `src/content/projects.js` |
| Diagramas de arquitetura dos projetos (componentes, o detalhe e as tecnologias de cada um) | `src/content/diagrams.js` |
| Página "Como trabalho com IA" (`lede` e ordem dos projetos) | `src/content/ai.js` |
| Texto pessoal, fatos rápidos, galeria | `src/content/about.js` |
| Prévia do link ao compartilhar (título, descrição, imagem 1200×630) | `index.html` (tags `og:`/`twitter:`) e `public/og.png` |
| Fonte da imagem de compartilhamento (e como regerar `public/og.png`) | `scripts/og.html` |
| Logos das empresas ("Onde atuei" e cargos) | `src/content/companies.js` e `public/img/companies/` |

## Publicar

Publicado no GitHub Pages com domínio próprio: https://walterdalla.uk/ (o domínio fica em `public/CNAME`).

Todo push na `main` roda `.github/workflows/ci.yml` (lint, testes, build) e, se passar,
publica `dist/`. O build usa `base: '/'` (`vite.config.js`); caminhos de `public/`
no conteúdo (ex.: `/cv/...`, `/img/...`) passam por `assetUrl` e acompanham o `base` se ele mudar.

O build pré-renderiza `/`, `/ai` e cada estudo de caso num `.html` próprio (título, descrição, Open Graph, conteúdo em inglês) e
os caminhos antigos em inglês (`/resume` etc.) como cópias de `/`; gera `404.html` (rotas desconhecidas e caminhos antigos
em português) e `sitemap.xml` (`/` e `/ai`) — ver `docs/features/seo.md`.
`public/robots.txt` e `public/llms.txt` orientam buscadores e agentes de IA.
