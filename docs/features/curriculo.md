---
aliases: [Resume, CV]
---

# Currículo

Seção `#resume` da página única (`Resume`; os caminhos antigos `/resume` e `/curriculo` redirecionam para `/#resume`). Sem título de terminal (`$ cat resume.md` saiu). Resumo profissional, PDFs para baixar, índice das seções (`ResumeIndex`: três chips com âncoras internas da seção, `#experiencia`, `#stack` e `#formacao`; a seção visível fica em destaque via `useActiveSection`) e as três partes: experiência, habilidades e formação. As partes não têm título próprio: `SectionHeading` sem `title` faz do eyebrow ("01 · experiência", "02 · habilidades", "03 · formação") o `h3` da parte, com o `id` que nomeia a `section` (`aria-labelledby`). Sem bloco de PDF no fim da página: o download fica no topo e em Contato. A empresa PJ não aparece mais aqui (o bloco dela fica só em Contato).

Experiência: linha do tempo (fotos abrem no `Lightbox`). Uma entrada com `positions` é um grupo de vínculos com a mesma empresa — título, período e nota próprios do site, e um cargo por vínculo com o texto do CV ou do LinkedIn, renderizado por `Position` como `h4`, ou `h5` dentro de um grupo, abaixo do `h4` do título do grupo; o grupo da empresa PJ tem o título "Consultor independente", com a razão social e os clientes na nota. Só o grupo desenha a linha lateral (`.xp__line`), que desce do ponto até o fim do grupo; a entrada de um cargo só tem o ponto. Cada cargo ou grupo mostra a logo da empresa (`WithLogo`, `CompanyLogo`) quando a experiência tem o campo `logo`, vindo de `companyLogos`.

Habilidades: um cartão por grupo de `skillGroups` (rótulo e tags), todos iguais; o destaque de grupo (`featured`) saiu do conteúdo e do código.

Formação: um cartão por item de `education` (hoje três: o bacharelado na UNESP, o técnico do COTIL e o minicurso de Spring Boot no COTIL, 2019). Item com `note` mostra a nota seguida dos links de `noteLinks` (lista, nesta ordem): `to` é rota interna, com "→", e `href` é link externo, com "↗". O bacharelado tem "Ver artigo ↗" (link externo, `hdl.handle.net`) e "Ver projeto →" (o estudo de caso da análise de insetos, `/projects/insect-behavioral-analysis`); o técnico do COTIL tem "Ver projeto →" (`/projects/atom`); o minicurso, "Ver publicação ↗". Abaixo dos cartões, os idiomas numa linha própria, sem cartão (rótulo e idiomas lado a lado; abaixo de 760px de largura do site, um embaixo do outro). Por último, o cartão "cursos" na largura toda (`Credentials`), com os 23 cursos de `credentials` em duas colunas (uma abaixo de 760px de largura do site, `@container (max-width: 759px)`): título, data `MM/AAAA` e "ver credencial ↗". Só os 4 primeiros ficam à vista (`CREDENTIALS_SHOWN`); os outros ficam no DOM com `hidden` e o botão "ver mais (19)" / "ver menos" (`aria-expanded`, foco fica nele) abre e fecha a lista. Os antigos caminhos da seção Conquistas (`/achievements`, `/conquistas`) levam a `/#formacao` (`LEGACY_REDIRECTS`, ver [layout.md](layout.md)).

O currículo segue o CV e o LinkedIn: resumo (`resumeLead`), habilidades, formação, idiomas e o texto dos cargos vêm do CV; do LinkedIn vêm a divisão do BTG (Act Digital e banco) e da Assertiva (backend e N3) em dois cargos, os freelas de 2020–2021 e bullets que o CV não tem (biometria no BTG, capacitação na Qyon, proteções contra sonegação na Linx). Onde os dois divergem, vale o CV (ex.: nível de inglês); da AgileEngine entra só o que o CV diz. Ao atualizar o CV, troque também os PDFs em `public/cv/` e `resumePdf.updated`.

## Símbolos de entrada

`Resume`, `ResumeIndex`, `Experience`, `Position`, `Credentials`, `CREDENTIALS_SHOWN` (`src/pages/Resume.jsx`), `SectionHeading`, `experiences`, `skillGroups`, `education`, `languages`, `credentials` (`src/content/experiences.js`), `resumePdf` (`src/content/profile.js`), `companyLogos` (`src/content/companies.js`), `CompanyLogo`, `Rich`.

## Interações

- [inicio.md](inicio.md): a faixa "Onde atuei" usa as mesmas logos.
- [tema-idioma.md](tema-idioma.md): textos `{ pt, en }` escolhidos por `l()`.
- [projetos.md](projetos.md): os links da formação abrem os estudos de caso da análise de insetos e do Atom (modal).
- [sobre.md](sobre.md): "ver formação →" leva a `/#formacao`.
- [contato.md](contato.md): o bloco da empresa PJ saiu daqui e fica só em Contato.
