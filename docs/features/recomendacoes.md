---
aliases: [Recommendations, Recomendações, Depoimentos]
---

# Recomendações

Seção `#recommendations` da página única, entre o Currículo e os Projetos, sem item no menu e sem caminho antigo (`menu: false`, `paths: []` em `SECTIONS`). Mostra as recomendações que o dono recebeu no LinkedIn: título, uma frase de apoio, um cartão por recomendação e, no fim, o link "ver no LinkedIn ↗" para `profile.linkedin` (nova aba).

Cada cartão (`article.card.recommendation`) traz o texto em `blockquote`, um `<p>` por parágrafo, e o bloco de quem recomendou (`div.recommendation__by`): nome, a linha de cargo do LinkedIn e "trabalhou com Walter no mesmo time · `<mês>`". Uma coluna; duas a partir de 760px de largura do site (`@container`, `recommendations.css`), com os cartões na mesma altura e o bloco de quem recomendou no pé.

## Invariantes

- `paragraphs[].pt` é o texto original, sem retoque; `src/recommendations-content.test.jsx` repete o texto inteiro e quebra com qualquer mudança. `en` é tradução: no site em inglês cada cartão mostra "Translated from Portuguese." (`recommendationTranslated`); em português não há aviso.
- `headline` é a linha de cargo de quem recomendou, como está no LinkedIn: não muda com o idioma.
- `date` (`MM/AAAA`) é o mês em que a recomendação foi dada e aparece sempre: um texto pode dizer "atualmente" sobre um vínculo que já acabou.
- Nenhum cartão mostra empresa nem link para o perfil de quem recomendou; os itens têm só `name`, `headline`, `date` e `paragraphs`.
- O bloco de quem recomendou é `div`, não `footer`: os testes acham o rodapé do site pelo papel `contentinfo`.
- O cartão é `article` para a troca de idioma reancorar a leitura nele (ver [tema-idioma.md](tema-idioma.md)).

## Símbolos de entrada

`Recommendations` (`src/pages/Recommendations.jsx`), `recommendations` (`src/content/recommendations.js`), textos `recommendationsTitle`, `recommendationsLead`, `recommendationRelation`, `recommendationTranslated`, `recommendationsSource` (`src/i18n/strings.js`).

## Interações

- [layout.md](layout.md): entrada de `SECTIONS` sem item no menu; enquanto a seção está na tela, nenhum item do menu fica marcado.
- [contato.md](contato.md): o link do fim usa o mesmo `profile.linkedin` do Contato e do Início.
- [seo.md](seo.md): a seção entra no HTML pré-renderizado de `/` (em inglês, com a tradução) e tem uma linha no `llms.txt`.
- [tema-idioma.md](tema-idioma.md): conteúdo `{ pt, en }`; o aviso de tradução depende do idioma atual.
