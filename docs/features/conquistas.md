---
aliases: [Achievements]
---

# Conquistas

Seção `#achievements` da página única (`/achievements` e `/conquistas` redirecionam para `/#achievements`). Adoção do software pela UNICAMP em destaque (título leva ao projeto) e cartões de formação e cursos, com link de comprovante quando houver (`proofUrl`; `proofKind: 'post'` troca o rótulo para "ver publicação ↗" / "see post ↗", ex.: o minicurso de Spring Boot no COTIL, 2019). Cartão com `projectSlug` ganha `card--link` e o link "sobre o projeto →" (o técnico do COTIL abre o estudo de caso em `/projects/atom`). O cartão "Cursos" (marca "AWS · DDD") lista os nomes de `certifications` (`src/content/experiences.js`). A seção está fora do menu (`menu: false` em `SECTIONS`) e do Início: chega-se pelos links do Sobre (`/#achievements`); enquanto ela está na tela, nenhum item do menu fica marcado. Cartão sem `photo` mostra `mark` (sigla curta) numa faixa baixa, nunca o texto repetido.

## Símbolos de entrada

`Achievements` (`src/pages/Achievements.jsx`), `featuredAchievement`, `achievements` (`src/content/achievements.js`), `Media`.

## Interações

- [projetos.md](projetos.md): `featuredAchievement.projectSlug` abre o estudo de caso em modal; `achievements[].projectSlug` também (o Atom, projeto fora da lista).
