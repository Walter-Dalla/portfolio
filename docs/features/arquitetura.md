---
aliases: [Architecture, Explorador de arquitetura, Stack por camada, Bloco de arquitetura]
---

# Arquitetura

A arquitetura de cada sistema fica dentro do estudo de caso do próprio projeto (o modal em `/projects/<slug>`): o diagrama interativo, a stack por camada e as decisões. Não há seção, página nem item de navegação "Arquitetura"; o Início não tem mais chamada para ela.

- **Onde aparece** (`Project`, em `src/pages/ProjectDetail.jsx`, dentro do `CaseModal`): projeto com `cover` e diagrama ganha o bloco "Arquitetura" (`id="architecture"`), na largura toda do container, abaixo do texto e da ficha: explorador, stack por camada e decisões. Projeto sem `cover` (Homelab) mostra o explorador no lugar da capa, com a mesma âncora, e a stack e as decisões como seções do texto.
- **Âncora** (`ARCHITECTURE_ID` = `architecture`, `src/content/architecture.js`): um link `/projects/<slug>#architecture` abre o caso e rola a folha do modal até o bloco (a folha é que rola, não a janela).
- **Explorador** (`ArchExplorer`): o `ArchDiagram` em modo interativo e o painel do nó. Cada nó é um botão (clique, Enter ou espaço); o escolhido, as linhas que o tocam (tracejado em movimento) e os vizinhos ganham destaque, e as outras linhas esmaecem. O painel mostra a camada (`diagramLayers`), a posição (`03 / 06`), o `detail`, as tags de `tech`, os vizinhos (botões) e duas setas que percorrem os nós na ordem de `nodes`, dando a volta. Abre no nó de `defaultNodeId` (`focus`; sem ele, o primeiro da camada `app`). Trocar de projeto volta o explorador ao nó padrão.
- **Layout**: com `side` (bloco "Arquitetura" e capa do projeto), o painel fica ao lado do diagrama quando o contêiner tem 1190px ou mais (`@container`; no caso aberto em modal, o contêiner é a folha, que tem `container-type: inline-size` e até 1240px; na página própria, a raiz do site); abaixo disso fica embaixo. Abaixo de ~700px o diagrama rola na horizontal dentro da moldura e o nó escolhido vem para o centro (só a moldura rola, nunca a página). Quando o diagrama não cabe na moldura, o `ArchDiagram` interativo marca `data-overflow` em `.arch-diagram__scroll` (na montagem e no `resize`) e o explorador mostra o aviso "arraste para o lado para ver o resto" (`archScrollHint`).
- **Stack por camada** (`StackList`, `projects[].stack`) e **decisões** (`Decisions`) vêm do projeto; bloco vazio não aparece. No bloco "Arquitetura" as decisões fecham em duas colunas largas.
- **Dados do diagrama** (`src/content/diagrams.js`): cada nó tem `layer`, `detail` e `tech`; nó da camada `external` ganha contorno tracejado; aresta com `bend: 'v'` sai por cima ou por baixo do nó e entra no alvo pelo lado.

## Invariantes

- Texto de portfólio: componentes, tecnologias e decisões. Não entram endereço de rede, porta, nome de máquina, segredo, limite interno, dívida nem problema conhecido (o teste "nada sensível nos textos" barra os primeiros).
- O diagrama desenha só o que o projeto (`about`, `stack`, `decisions`) ou o `detail` do nó dizem.
- Nenhuma linha passa por cima de um nó, e os textos cabem no nó (label até 19 caracteres, sub até 24): há teste para os dois.
- Quem pediu menos movimento não vê animação: as linhas ativas ficam paradas e os blocos `.reveal` aparecem direto.
- Todo projeto com diagrama tem o elemento `#architecture` no estudo de caso (há teste por sistema).

## Símbolos de entrada

`Project` (`src/pages/ProjectDetail.jsx`), `CaseModal`, `ARCHITECTURE_ID` (`src/content/architecture.js`), `ArchExplorer`, `StackList`, `Decisions`, `ArchDiagram`, `edgePoints`, `nodeBox` (`src/components/`), `diagrams`, `diagramLayers`, `defaultNodeId` (`src/content/diagrams.js`).

## Interações

- [projetos.md](projetos.md): o estudo de caso monta o bloco com o diagrama, a `stack` e as `decisions` do projeto.
- [layout.md](layout.md): `useScrollRestoration` rola até a âncora `#architecture` ao chegar por um link (com o caso aberto em modal, rola a folha).
- [seo.md](seo.md): a arquitetura sai pré-renderizada dentro do HTML de cada rota de caso.
- [tema-idioma.md](tema-idioma.md): diagrama e painel usam só tokens de cor e textos `{ pt, en }`.
