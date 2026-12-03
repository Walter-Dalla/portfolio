---
aliases: [Contact]
---

# Contato

Seção `#contact` da página única (`/contact` e `/contato` redirecionam para `/#contact`). Disponibilidade (`profile.availability`) abaixo do título; e-mail em destaque com "Enviar e-mail" (`mailto:`) e "Copiar e-mail" (`CopyButton`), logo abaixo do e-mail, o bloco do currículo (texto de apoio, os dois PDFs como botões, o do idioma atual primeiro, e "ver currículo online →", que leva a `/#resume`), depois LinkedIn, GitHub, local e a empresa PJ. Sem formulário nem backend. O endereço cabe numa linha em 390px (`contact.css`).

## Símbolos de entrada

`Contact` (`src/pages/Contact.jsx`; não há mais cartão de contato da PJ no Início, o `company` aparece aqui), `CopyButton`, `profile`, `company` (`src/content/profile.js`).

## Interações

- [curriculo.md](curriculo.md): links dos PDFs via `availableResumes`.
- [inicio.md](inicio.md): o hero mostra a mesma disponibilidade e o botão "fale comigo →" para `/#contact`.
- [layout.md](layout.md): o rodapé esconde o bloco "Fale comigo" na página única, porque esta seção já traz os contatos.
