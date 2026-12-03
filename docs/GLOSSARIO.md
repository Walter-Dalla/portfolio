# Glossário — linguagem do site ↔ linguagem do código

## Páginas

| Negócio | Código | Evite / nota |
|---|---|---|
| Página única | `SinglePage`, rota `/` | o site inteiro numa página; "página" de Currículo, Projetos etc. é só a seção |
| Seção | `SECTIONS` (`{ id, key, menu, paths }`), `sectionHref(id)` → `/#id` | cada seção é um `<section id>`; Conquistas não tem item de menu |
| Início (home) | `Home`, topo de `/` | |
| Currículo | `Resume`, seção `#resume` | "CV" só para o PDF |
| Projetos | `Projects`, seção `#projects` | |
| Como trabalho com IA | `Ai`, seção `#ai` | |
| Conquistas | `Achievements`, seção `#achievements` | "prêmios" (é só um tipo de conquista) |
| Sobre mim | `About`, seção `#about` | |
| Contato | `Contact`, seção `#contact` | "formulário" (não há formulário) |
| Projeto (estudo de caso) | `Project` (`ProjectDetail.jsx`), rota `/projects/:slug` | |
| Estudo de caso em modal | `CaseModal`, `CASE_AS_MODAL` (`App.jsx`) | folha de tela cheia sobre a página única, que fica inerte por trás; "página de projeto" é só `ProjectDetail`, com `CASE_AS_MODAL` desligado |

## Conteúdo

| Negócio | Código | Evite / nota |
|---|---|---|
| Experiência (item da linha do tempo) | `experiences` | pode ser um grupo de vínculos |
| Cursos | `credentials` (lista com data e link na seção Currículo), `certifications` (nomes no cartão de Conquistas) | "certificações" (selo de curso não é certificação) |
| Bullet só da página IA | `aiOnly` (em `experiences[].bullets[]`) | aparece na seção IA, não no Currículo |
| Vínculo (cargo dentro de um grupo) | `experiences[].positions`, `Position` | "experiência" para o cargo de dentro do grupo |
| Habilidades / stack | `skillGroups` | |
| Métricas de impacto | `metrics` | |
| Logo da empresa | `CompanyLogo`, `companyLogos` (`src/content/companies.js`, arquivos em `public/img/companies/`) | usada em "Onde atuei" (`workedAt`) e nos cargos do Currículo; `alt` vazio, o nome vem em texto |
| Resumo do projeto (problema, o que fiz, resultado) | `projects[].brief` | |
| Decisões de arquitetura (cartões) | `projects[].decisions`, `Decisions` | "ADR" só como referência ao formato |
| Diagrama de arquitetura | `diagrams`, `ArchDiagram` | |
| Componente do diagrama | `diagrams[slug].nodes` | "componente" na tela, "nó" no código |
| Camada do componente | `diagramLayers`, `nodes[].layer` | não é a camada da stack (`stack[].layer`) |
| Stack por camada | `projects[].stack`, `StackList` | "tecnologias" é a linha de tags da ficha (`tags`) |
| Bloco "Arquitetura" do projeto | `ARCHITECTURE_ID` | explorador, stack por camada e decisões no estudo de caso; não é uma seção nem uma página |
| Números de engenharia da ficha | `facts.commits`, `facts.tests`, `facts.mutation` (`numbers` de `simpleProject`) | |
| Categoria de projeto (filtro) | `projectCategories` | |
| Conquista em destaque | `featuredAchievement` | |
| Fatos rápidos | `about.facts` | |
| PDF do currículo | `resumePdf`, `public/cv/` | |

## Interface

| Negócio | Código | Evite / nota |
|---|---|---|
| Tema claro/escuro | `ThemeProvider`, `useTheme`, `data-theme` | "dark mode" só no tema escuro |
| Idioma PT/EN | `LanguageProvider`, `useI18n`, `strings` | |
| Cabeçalho / navegação | `Header`, `NAV_ITEMS`, `useActiveSection` | fixo ao rolar; menu no celular; links de âncora que marcam a seção na tela |
| Rodapé | `Footer` | "Fale comigo", nome e local e o colofão (como o site é feito, código); sem navegação nem © |
| Visualizador de imagem (ampliar) | `Lightbox`, `useLightbox`, `Zoom` | |
| Explorador do diagrama | `ArchExplorer` | diagrama clicável com o painel do componente escolhido |
| Filtro em pílula | `.chips`, `.chip` (`global.css`) | categorias em Projetos |
| Botão copiar e-mail | `CopyButton` | |
| Voltar ao topo | `BackToTop` | |
| Prévia do link (LinkedIn, WhatsApp) | tags Open Graph em `index.html`, `public/og.png` (fonte: `scripts/og.html`) | |

## Armadilhas

| No código | Significa | Por quê |
|---|---|---|
| `t(chave)` | texto de interface (`src/i18n/strings.js`) | conteúdo usa `l(valor)` com `{ pt, en }` em `src/content/` |
| campo `null` no conteúdo | bloco não aparece na página | o design tem placeholders (`[FOTO]`) que não vão para produção |
| `Media` sem `src` | bloco decorativo no lugar da foto | mostra um rótulo, nunca o texto do placeholder |
| caminho `/projects`, `/resume`… | antiga página, hoje só redireciona para `/#projects`, `/#resume`… (`SectionRedirect`, `SECTIONS[].paths`) | links novos usam `sectionHref`; os caminhos em português (`/projetos`, `/curriculo`…) passam pelo `404.html` e só existem como redirect no cliente; `/projects/:slug` é rota de verdade (o modal) |
| `slug` de projeto | id em inglês, ex.: `insect-behavioral-analysis` | slug renomeado entra em `LEGACY_PROJECT_SLUGS` para o link antigo continuar valendo |
