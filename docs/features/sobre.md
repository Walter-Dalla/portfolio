---
aliases: [About, Sobre mim]
---

# Sobre mim

Seção `#about` da página única (`/about` e `/sobre` redirecionam para `/#about`). Texto pessoal ligado ao currículo, aos projetos e às conquistas, fatos rápidos, galeria de fotos (só com fotos) e linha da história com links ("Como cheguei aqui", 8 marcos em sequência). Um parágrafo trata o KittyCafé como teste de estresse dos agentes e o objetivo de gastar o mínimo de tokens por feature no wh-harness; parágrafo sem `links` não mostra a linha de links. Os fatos seguem `experiences`, `projects` e o LinkedIn: ao mudar o CV ou um projeto, confira o texto aqui.

A galeria (quando houver fotos) tem o título "Fora do trabalho" / "Outside work" (`galleryTitle`) e abre no `Lightbox`. Os links do texto e da história usam `sectionHref` (`/#resume`, `/#achievements`) ou `/projects/<slug>` (estudo de caso em modal).

## Símbolos de entrada

`About` (`src/pages/About.jsx`), `about` (`src/content/about.js`).

## Interações

- [tema-idioma.md](tema-idioma.md): textos `{ pt, en }`.
- [curriculo.md](curriculo.md), [projetos.md](projetos.md), [conquistas.md](conquistas.md): destino dos links do texto e da linha da história.
