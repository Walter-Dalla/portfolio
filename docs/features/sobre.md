---
aliases: [About, Sobre mim]
---

# Sobre mim

Seção `#about` da página única, a primeira depois do Início (`/about` e `/sobre` redirecionam para `/#about`). Texto pessoal (`about.intro` e `about.paragraphs`, cada parágrafo com seus `links`) ligado ao contato, ao currículo, aos projetos e à formação, fatos rápidos e galeria de fotos (só com fotos). A linha da história ("Como cheguei aqui") saiu, com o `story` do conteúdo e as constantes de link dela. Um parágrafo trata o KittyCafé como teste de estresse dos agentes e o objetivo de gastar o mínimo de tokens por feature no wh-harness; parágrafo sem `links` não mostra a linha de links. Os fatos seguem `experiences`, `projects` e o LinkedIn: ao mudar o CV ou um projeto, confira o texto aqui.

A galeria (quando houver fotos) tem o título "Fora do trabalho" / "Outside work" (`galleryTitle`) e abre no `Lightbox`. Os links do texto usam `sectionHref` (`/#contact`, `/#resume`, `/#projects` e "ver formação →", `/#formacao`, a parte Formação do Currículo) ou `/projects/<slug>` (estudo de caso em modal).

## Símbolos de entrada

`About` (`src/pages/About.jsx`), `about` (`src/content/about.js`).

## Interações

- [tema-idioma.md](tema-idioma.md): textos `{ pt, en }`.
- [curriculo.md](curriculo.md), [projetos.md](projetos.md), [contato.md](contato.md): destino dos links do texto.
