---
aliases: [Tema, Idioma, i18n, Dark mode]
---

# Tema e idioma

Tema escuro e claro, idioma EN (padrão) e PT, ambos lembrados no `localStorage`. Sem idioma salvo, `detectLang` (`src/i18n/detect.js`) abre em PT quando `window.navigator.language` começa com `pt` e em EN nos outros casos; a detecção não grava nada (só a escolha no botão grava `wd-lang`, `LANG_KEY` em `src/i18n/context.js`), e o script do `index.html` põe `lang="pt-BR"` pela mesma regra antes do primeiro paint. `detectLang` lê só `window.navigator`: o `navigator` global do Node faria o pré-render sair em português numa máquina pt-BR. Sem escolha salva, o tema segue `prefers-color-scheme` (escuro se o navegador não informar), já no script do `index.html` antes do primeiro paint; a escolha no botão passa a valer (`wd-theme`, `THEME_KEY`). A mesma regra, no app, é `initialTheme()` (`src/theme/initial.js`): estado inicial do `ThemeProvider` e tema que o gate de hidratação compara com o HTML pré-renderizado (escuro), ver [seo.md](seo.md). O `<meta name="theme-color">` acompanha o tema.

Trocar de idioma não tira a pessoa do lugar (`src/i18n/anchor.js`): os textos mudam de tamanho e a página de altura, então `setLang` guarda antes da troca um bloco na tela (`pickAnchor`: entre `main section[id]`, `main h2`, `main h3` e `main article`, o primeiro, na ordem do documento, que começa na linha logo abaixo do cabeçalho fixo ou abaixo dela, ainda dentro da janela; sem ele, o mais interno que atravessa essa linha, com a seção em volta por último) e a distância dele ao topo da janela; depois da troca, antes da pintura, `restoreAnchor` rola a janela o quanto o bloco andou. Se o bloco foi recriado (a `key` depende do idioma), vale o da mesma posição na lista. No topo da página nada muda.

Largura estável (`StableText`, `src/i18n/StableText.jsx`): itens do menu e botões do hero guardam a largura do idioma mais longo. O texto do outro idioma vai em `data-alt` e o CSS (`.stable-text::after` com `content: attr(data-alt)`, em `layout.css`) o desenha invisível na mesma célula; o DOM só tem o texto do idioma atual.

## Símbolos de entrada

`ThemeProvider`, `useTheme`, `initialTheme`, `THEME_KEY` (`src/theme/`), `LanguageProvider`, `useI18n`, `pick`, `strings`, `detectLang`, `LANG_KEY`, `pickAnchor`, `restoreAnchor` (`src/i18n/anchor.js`), `StableText` (`src/i18n/`), `readStored`, `writeStored`.

## Interações

- [layout.md](layout.md): os botões de tema e idioma ficam no `Header`; os itens do menu usam `StableText`.
- [inicio.md](inicio.md): os três botões do hero usam `StableText`.
- [seo.md](seo.md): `detectLang()` e `initialTheme()` decidem se o HTML pré-renderizado é hidratado.
- [recomendacoes.md](recomendacoes.md): o texto original é o português; em inglês cada cartão avisa que é tradução.
