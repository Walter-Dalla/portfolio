---
aliases: [Contact]
---

# Contato

Seção `#contact` da página única, a última (`/contact` e `/contato` redirecionam para `/#contact`). Disponibilidade (`profile.availability`) abaixo do título; e-mail em destaque com "Enviar e-mail" (`mailto:`) e "Copiar e-mail" (`CopyButton`), logo abaixo do e-mail, o bloco do currículo (texto de apoio, os dois PDFs como botões, o do idioma atual primeiro, e "ver currículo online →", que leva a `/#resume`), depois os cartões de LinkedIn e GitHub (cada um com o ícone, `LinkedinIcon` e `GithubIcon`) e o de local e fuso. Depois dos cartões, o bloco da empresa PJ (`section.contact__company`, rotulado pelo `h3` do nome): rótulo "empresa (PJ)", razão social, CNPJ e cidade, o texto da empresa e a atividade com o CNAE (`company.activity`). O bloco saiu do Currículo e fica só aqui; `company` `null` o esconde. Sem formulário nem backend. O endereço cabe numa linha em 390px (`contact.css`).

## Símbolos de entrada

`Contact` (`src/pages/Contact.jsx`; o `company` aparece só aqui, nem no Início nem no Currículo), `CopyButton`, `LinkedinIcon`, `GithubIcon` (`src/components/Icons.jsx`), `profile`, `company` (`src/content/profile.js`).

## Interações

- [curriculo.md](curriculo.md): links dos PDFs via `availableResumes`; o bloco da empresa PJ saiu do Currículo.
- [inicio.md](inicio.md): o hero mostra a mesma disponibilidade e o botão "fale comigo →" para `/#contact`.
- [layout.md](layout.md): o rodapé esconde o bloco "Fale comigo" na página única, porque esta seção já traz os contatos (em `/ai` ele aparece).
- [recomendacoes.md](recomendacoes.md): o link "ver no LinkedIn ↗" do fim da seção usa o mesmo `profile.linkedin`.
