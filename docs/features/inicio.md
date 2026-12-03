---
aliases: [Home, Página inicial]
---

# Início

Primeira seção da página única (`Home`, sem `id` próprio: é o topo). Apresentação: nome (`h1`), frase de efeito, o pitch (`profile.pitch`, numa linha só no desktop), disponibilidade (`profile.availability`; `null` esconde a linha), botão "ver projetos" (ação principal, leva a `/#projects`), botão secundário "fale comigo →" (leva a `/#contact`) e um botão de currículo (o PDF do idioma atual; o do outro idioma fica no Currículo), mais os links de linkedin, github e e-mail. Sem comandos de terminal no hero (não há `$ whoami`).

Abaixo do hero, a faixa "Onde atuei" (`workedAt`: itens `{ name, logo }`; `name` é texto ou `{ pt, en }`; BTG Pactual, Linx (Grupo Stone), AgileEngine, Qyon), cada empresa com a logo (`CompanyLogo`, de `companyLogos`) ao lado do nome, sem links. Depois, as quatro métricas de impacto (`metrics`), todas do mesmo tamanho: a primeira é o P95 do antifraude do PIX (`7s→4,5s`, com `value` `{ pt, en }` porque a vírgula muda no inglês); a terceira, "6 projetos … IA coding", é o número de projetos com `ai`, contando `projects` e `unlistedProjects`, amarrado por `home-metrics.test.jsx`. O Início termina nas métricas: a chamada de arquitetura, os destaques de projetos, os atalhos e o cartão de contato da PJ saíram (a arquitetura de cada sistema fica no estudo de caso; os contatos, na seção Contato).

Sem `profile.photo` não há bloco de retrato (`hero__aside`): o local (`hero__location`) fica no texto do hero, logo acima da disponibilidade. Com foto, o retrato volta ao lado e, no celular, vira um avatar redondo acima do nome, para o nome e os botões ficarem na primeira tela (`home.css`).

## Símbolos de entrada

`Home` (`src/pages/Home.jsx`), `profile`, `workedAt`, `metrics` (`src/content/profile.js`), `CompanyLogo` (`src/components/CompanyLogo.jsx`), `companyLogos` (`src/content/companies.js`), `sectionHref` (`src/components/sections.js`).

## Interações

- [layout.md](layout.md): `SinglePage` monta o Início antes das outras seções; o item "Início" do menu só fica marcado no topo.
- [curriculo.md](curriculo.md): o botão do hero baixa o PDF de `resumePdf` no idioma atual; as logos de `companyLogos` também aparecem nos cargos.
- [projetos.md](projetos.md): "ver projetos" leva à seção Projetos (`/#projects`).
- [contato.md](contato.md): "fale comigo →" leva a `/#contact`; a mesma frase de `profile.availability` aparece nas duas seções.
