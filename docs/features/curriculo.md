---
aliases: [Resume, CV]
---

# Currículo

Seção `#resume` da página única (`Resume`; o caminho antigo `/resume` redireciona para `/#resume`). Sem título de terminal (`$ cat resume.md` saiu). Resumo profissional, PDFs para baixar, índice das seções (`ResumeIndex`: chips com âncoras internas da seção `#experiencia`, `#stack`, `#formacao`, `#empresa`; a seção visível fica em destaque via `IntersectionObserver`), linha do tempo das experiências (fotos abrem no `Lightbox`; uma entrada com `positions` é um grupo de vínculos com a mesma empresa — título, período e nota próprios do site, e um cargo por vínculo com o texto do CV ou do LinkedIn, renderizado por `Position` como `h4`, ou `h5` dentro de um grupo, abaixo do `h4` do título do grupo; cada cargo ou grupo mostra a logo da empresa (`WithLogo`, `CompanyLogo`) quando a experiência tem o campo `logo`, vindo de `companyLogos`; o grupo da empresa PJ tem o título "Consultor independente", com a razão social e os clientes na nota), grupos de habilidades, formação (item com `note` e `noteLink` opcionais: `noteLink.to` é rota interna, com "→", e `noteLink.href` é link externo, com "↗"; o técnico do COTIL abre o estudo de caso em `/projects/atom`; ao lado, idiomas e o cartão "cursos" (sem barra no fim, como os rótulos dos grupos de habilidades) com os 4 cursos de `credentials`, sempre visíveis: título, data `MM/AAAA` e "ver credencial ↗") e a empresa PJ. Sem bloco de PDF no fim da página: o download fica no topo e em Contato.

O currículo segue o CV e o LinkedIn: resumo (`resumeLead`), habilidades, formação, idiomas e o texto dos cargos vêm do CV; do LinkedIn vêm a divisão do BTG (Act Digital e banco) e da Assertiva (backend e N3) em dois cargos, os freelas de 2020–2021 e bullets que o CV não tem (biometria no BTG, capacitação na Qyon, proteções contra sonegação na Linx). Onde os dois divergem, vale o CV (ex.: nível de inglês); da AgileEngine entra só o que o CV diz. Ao atualizar o CV, troque também os PDFs em `public/cv/` e `resumePdf.updated`.

## Símbolos de entrada

`Resume`, `Experience`, `Position` (`src/pages/Resume.jsx`), `experiences`, `skillGroups`, `education`, `languages`, `certifications`, `credentials` (`src/content/experiences.js`), `resumePdf`, `company` (`src/content/profile.js`), `companyLogos` (`src/content/companies.js`), `CompanyLogo`, `Rich`.

## Interações

- [inicio.md](inicio.md): a faixa "Onde atuei" usa as mesmas logos.
- [tema-idioma.md](tema-idioma.md): textos `{ pt, en }` escolhidos por `l()`.
