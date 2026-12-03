---
aliases: [Cabeçalho, Navegação, Rodapé, Rotas]
---

# Layout do site

O site é uma página só (`SinglePage`, `src/pages/SinglePage.jsx`, na rota `/`): o Início e, em seguida, as seções Currículo, Projetos, IA, Sobre, Conquistas e Contato, cada uma um `<section id>` (`resume`, `projects`, `ai`, `about`, `achievements`, `contact`). A lista fica em `SECTIONS` (`src/components/sections.js`, itens `{ id, key, menu, paths }`; `sectionHref(id)` devolve `/#id`) e alimenta a página, o menu, os redirecionamentos e o SEO. O menu tem 6 itens (Início, Currículo, Projetos, IA, Sobre, Contato); Conquistas (`menu: false`) fica fora do menu e chega-se a ela pelos links do Sobre. Moldura comum: cabeçalho com navegação e toggles, rodapé, rotas e página 404.

- Rotas (`src/App.jsx`): `/` (`SinglePage`) com a rota filha `/projects/:slug` (`CaseModal`, ver [projetos.md](projetos.md)); `CASE_AS_MODAL` (`true`) escolhe o modal, e `false` devolve a página de projeto própria (`ProjectDetail`). Os caminhos das antigas páginas (`/resume`, `/projects`, `/ai`, `/about`, `/achievements`, `/contact` e os em português de `SECTIONS[].paths`: `/curriculo`, `/projetos`, `/sobre`, `/conquistas`, `/contato`) redirecionam para `/#<id>` mantendo a query (`SectionRedirect`: `/projects?cat=research` mantém o filtro). `/projetos/:slug` redireciona para `/projects/:slug` (`LegacyProjectRedirect`, com `LEGACY_PROJECT_SLUGS` para slug renomeado). Rota desconhecida cai em `NotFound`.
- O cabeçalho é fixo ao rolar (`position: sticky`, fundo translúcido); a marca é `t('siteName')` e leva a `/`. Os itens vêm de `NAV_ITEMS` (`src/components/nav.js`: Início + as seções com `menu: true`) e são links de âncora (`/#id`). O item da seção na tela fica marcado com `aria-current="true"` (`useActiveSection(ids, watch, { clearOnLeave })`, `src/components/useActiveSection.js`, faixa entre 20% e 30% da altura da janela): o Início só no topo da página e nenhum item enquanto a tela está em Conquistas; fora de `/` (404) nenhum. Abaixo de 760px a navegação vira um menu (`menu-toggle`, `aria-expanded`) que fecha com Esc, ao trocar de rota e ao clicar num item. A marca nunca quebra nem encolhe; quando a navegação ocupa a linha toda (de 760px a ~930px), os botões de idioma e tema descem para a linha de baixo, alinhados à direita.
- Classes comuns de interação em `global.css`: `.chips`/`.chip` (filtros em pílula de Projetos), realce de `.btn` e `.link` ao passar o mouse e `.reveal` (entrada do bloco ao rolar).
- `useScrollRestoration` (`useScrollRestoration({ overlay })`): rota nova abre no topo, ou na âncora quando o link traz uma (`/#projects`, `/projects/<slug>#architecture`; vale também na primeira carga); "voltar"/"avançar" restaura a posição; trocar só a query (`?cat=`) não rola. Clique no menu para uma âncora da página em que a pessoa já está rola suave, salvo `prefers-reduced-motion` (`scrollToHash(hash, behavior)`); se as fontes ainda carregam, realinha na seção quando chegam. Com o caso aberto em modal (`overlay`), caminho novo sem âncora não leva a janela ao topo.
- Ordem do CSS: `global.css` é importado antes do `App` (`src/main.jsx`, `src/entry-server.jsx`), então o CSS do componente vence um empate de especificidade com uma classe comum (`.page`, `.card`, `.media`, `.grid`); há teste (`src/css-order.test.jsx`).
- `BackToTop`: botão "↑" que aparece após rolar uma tela.
- Rodapé, de cima para baixo: bloco "Fale comigo" / "Get in touch" (`h2`; e-mail, `in/walter-dalla` e `Walter-Dalla` por extenso, de `profile`, com `CopyButton` ao lado do e-mail), nome e local e o colofão (`.site-footer__colophon`): "Como este site é feito →", que abre `/projects/portfolio` (projeto fora da lista), e "código ↗", o repositório; sem navegação e sem ©. O bloco "Fale comigo" some em `/` (a seção Contato já traz os mesmos contatos) e enquanto um caso está aberto.
- Com um estudo de caso aberto (`Layout`, por `useMatch('/projects/:slug')` e `caseAsModal`), cabeçalho, rodapé, `BackToTop`, o atalho "pular para o conteúdo" e a página por trás (`SinglePage`) ficam `inert` e `aria-hidden`: o Tab fica no modal.
- `CopyButton`: copia um texto (e-mail) e confirma por dois segundos; usado em Contato e no rodapé. Largura estável: rótulo e "copiado ✓" ocupam a mesma célula do grid (`button.copy-btn`); a classe `copy-link` dá a cara de link no rodapé.
- `Lightbox` + `useLightbox` + `Zoom`: visualizador de imagens em tela cheia (Esc, ← →), usado nas galerias.
- Textos sem cara de terminal: sem comando de shell no cabeçalho nem nas seções, e rótulos de interface sem `//`, `/` ou `~/` (testes `src/plain-labels.test.jsx` e `src/no-terminal.test.jsx`).
- A 404 oferece atalhos para Projetos, Currículo e Contato (`/#projects`, `/#resume`, `/#contact`).
- `index.html` traz as tags Open Graph/Twitter (prévia do link; imagem em `public/og.png`, cuja fonte é `scripts/og.html`), `theme-color` e `apple-touch-icon`.

## Símbolos de entrada

`App`, `SectionRedirect`, `CASE_AS_MODAL`, `LEGACY_PROJECT_SLUGS`, `LegacyProjectRedirect` (`src/App.jsx`), `SinglePage` (`src/pages/`), `SECTIONS`, `sectionHref` (`src/components/sections.js`), `Layout`, `Header`, `Footer`, `NAV_ITEMS`, `useActiveSection`, `BackToTop`, `CopyButton`, `Lightbox`, `useLightbox`, `Zoom`, `useScrollRestoration` (`src/components/`), `NotFound`, `usePageTitle`. Com o caso em modal, o `document.title` é definido só por `SinglePage` (Início ou título do projeto); as seções não mexem nele (`NotFound` define o da 404).

## Interações

- [tema-idioma.md](tema-idioma.md): `Header` usa `useTheme` e `useI18n`.
- [projetos.md](projetos.md): o caso abre como modal sobre a página única; `SinglePage` devolve o foco ao cartão que o abriu.
- [arquitetura.md](arquitetura.md): os links para a arquitetura de um projeto dependem da rolagem até a âncora.
- [seo.md](seo.md): no GitHub Pages, caminho desconhecido e caminho antigo em português caem no `404.html` gerado pelo pré-render (os antigos em inglês têm um `.html` com o conteúdo de `/`); só `/` e os casos têm `.html` próprio.
