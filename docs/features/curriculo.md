---
aliases: [Resume, CV]
---

# Currículo

Resumo profissional, PDFs para baixar, índice das seções (`ResumeIndex`: chips com âncoras `#experiencia`, `#stack`, `#formacao`, `#empresa`; a seção visível fica em destaque via `IntersectionObserver`), linha do tempo das experiências (fotos abrem no `Lightbox`; uma entrada com `positions` é um grupo de vínculos com a mesma empresa — título, período e nota próprios do site, e um cargo por vínculo com o texto do CV ou do LinkedIn, renderizado por `Position` como `h4`), grupos de habilidades, formação (com idiomas e certificações: as 4 tags e o botão "mostrar mais", que abre a lista completa de licenças e certificados, `credentials`, 23 itens agrupados por emissor, data `MM/AAAA` e "ver credencial ↗") e a empresa PJ. Sem bloco de PDF no fim da página: o download fica no topo e em Contato.

O currículo segue o CV e o LinkedIn: resumo (`resumeLead`), habilidades, formação, idiomas e o texto dos cargos vêm do CV; do LinkedIn vêm a divisão do BTG (Act Digital e banco) e da Assertiva (backend e N3) em dois cargos, os freelas de 2020–2021 e bullets que o CV não tem (biometria no BTG, capacitação na Qyon, proteções contra sonegação na Linx). Onde os dois divergem, vale o CV (ex.: nível de inglês); da AgileEngine entra só o que o CV diz. Ao atualizar o CV, troque também os PDFs em `public/cv/` e `resumePdf.updated`.

## Símbolos de entrada

`Resume`, `Experience`, `Position` (`src/pages/Resume.jsx`), `experiences`, `skillGroups`, `education`, `languages`, `certifications`, `credentials` (`src/content/experiences.js`), `resumePdf`, `company` (`src/content/profile.js`), `Rich`.

## Interações

- [tema-idioma.md](tema-idioma.md): textos `{ pt, en }` escolhidos por `l()`.
