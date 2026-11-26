---
name: Perene Produção de Mudas
description: Identidade visual do site institucional e do blog da Perene.
colors:
  forest: "#053830"
  deep: "#062820"
  lime: "#a3c614"
  lime-light: "#c1dc59"
  amber: "#f39200"
  ink: "#15382c"
  muted: "#4a5559"
  paper: "#f6f7ee"
  white: "#fff"
  light-copy: "#f2faf0"
  line: "#d9e1d5"
  lime-button-text: "#182b0d"
  lime-button-hover: "#bbd740"
typography:
  display:
    fontFamily: 'Manrope, "Trebuchet MS", sans-serif'
    fontSize: "clamp(3.5rem, 6.55vw, 5.9rem)"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-.04em"
  article-display:
    fontFamily: 'Manrope, "Trebuchet MS", sans-serif'
    fontSize: "clamp(2.45rem, 6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-.04em"
  headline:
    fontFamily: 'Manrope, "Trebuchet MS", sans-serif'
    fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.09
    letterSpacing: "-.04em"
  title:
    fontFamily: 'Manrope, "Trebuchet MS", sans-serif'
    fontSize: "clamp(1.25rem, 2.1vw, 1.55rem)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-.028em"
  body:
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
  filter:
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif'
    fontSize: ".96rem"
    fontWeight: 600
    lineHeight: 1.55
  nav:
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.55
  strip-label:
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  control: "5px"
  coverage: "6px"
  image: "8px"
  card: "12px"
  pill: "50px"
spacing:
  section-block: "clamp(70px, 8vw, 112px)"
  split-gap: "clamp(40px, 7vw, 106px)"
  grid-gap: "clamp(16px, 2.4vw, 30px)"
  card-padding: "1.35rem"
  card-padding-tablet: ".95rem"
  card-padding-mobile: "1.15rem"
components:
  button-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-button-text}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: ".65rem 1.2rem"
  button-lime-hover:
    backgroundColor: "{colors.lime-button-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: ".65rem 1.2rem"
  button-dark:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: ".65rem 1.2rem"
  button-dark-hover:
    backgroundColor: "{colors.deep}"
  blog-filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.filter}"
    rounded: "{rounded.pill}"
    padding: ".4rem .9rem"
  blog-filter-selected:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
  site-navigation:
    backgroundColor: "#06282068"
    textColor: "#ecf2e7"
    typography: "{typography.nav}"
  species-strip:
    backgroundColor: "{colors.lime}"
    textColor: "#172c0c"
    typography: "{typography.strip-label}"
    padding: ".45rem .65rem"
  plant-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  post-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  coverage:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    rounded: "{rounded.coverage}"
    padding: ".8rem 1.15rem"
---

# Sistema de design da Perene Produção de Mudas

## Overview

**Direção visual** — Do berçário ao campo.

Faixas amplas em verde-floresta e branco quente enquadram fotografias de mudas, viveiro e trabalho no campo. Títulos arredondados e encorpados dão peso à informação principal. A lima aproxima ações e navegação da cor das folhagens.

- Fotografias com recorte que mantém visíveis a muda, o viveiro ou a equipe.
- Superfícies planas, divisórias finas e cantos discretos.
- Símbolo da Perene em lima-clara com ponto âmbar sobre fundo escuro.

## Colors

### Primary

- **Verde-floresta e verde profundo** (`forest`, `deep`). O floresta sustenta o bloco de assistência, os links e os controles selecionados. O profundo aparece no rodapé, no menu móvel e no topo dos artigos.

### Secondary

- **Lima e lima-clara** (`lime`, `lime-light`). Lima preenche a faixa de atalhos, o bloco de contato e o botão principal com texto escuro. Lima-clara realça o slogan, o link atual e o foco sobre fundos escuros.

### Tertiary

- **Âmbar** (`amber`). Aparece no ponto do símbolo da Perene e no ícone de localização.

### Neutral

- **Tinta e cinza de texto** (`ink`, `muted`). Tinta é a cor base sobre fundos claros, e o cinza do briefing é usado em parágrafos auxiliares, descrições e texto de artigos.
- **Papel e branco** (`paper`, `white`). Papel é o branco quente da seção institucional, do blog e dos cartões de mudas. Branco é a base da página, dos cartões do blog e dos títulos sobre verde-floresta.
- **Texto claro e linha** (`light-copy`, `line`). O texto claro acompanha o corpo sobre fundos verdes. A linha clara divide conteúdo em superfícies de papel.

## Typography

Manrope compõe os títulos com peso 800, entrelinha curta e espaçamento negativo. Source Sans 3 compõe textos, navegação e controles. As duas famílias variáveis são servidas localmente.

- **Abertura.** O título ocupa duas linhas com a segunda em lima-clara. Até 790 px, a escala muda para `clamp(3.15rem, 9vw, 4.5rem)`. Até 600 px, usa `clamp(2.95rem, 11.1vw, 4.3rem)`.
- **Seções e cartões.** Os títulos de seção usam a escala `headline` e os de cartões seguem `title`. No blog, os títulos dos cartões variam de `1.22rem` a `1.45rem`.
- **Leitura.** A abertura dos artigos usa `article-display`. Os parágrafos da página têm entrelinha 1,55, e a coluna de texto dos artigos tem largura máxima de `72ch`. A categoria em negrito e o tempo de leitura usam `.91rem`.

## Layout

O conteúdo institucional usa uma grade central de até 1180 px, com recuo lateral mínimo de 48 px em telas largas. Institucional e assistência usam duas colunas. Catálogo e blog usam três colunas com imagens de proporção 1,62. Os artigos têm coluna de até 790 px e capa panorâmica de proporção 2,07.

- **Até 940 px.** Recuos laterais de 32 px e espaçamento de 36 px nas seções de duas colunas.
- **Até 790 px.** Recuos de 22 px, menu recolhível em duas colunas e cabeçalho com altura mínima de 67 px e espaçamento horizontal de `.625rem`. Institucional e assistência empilham texto e foto, nessa ordem. Catálogo e blog mantêm três colunas com espaço de 14 px.
- **Até 600 px.** Recuos de 18 px, seções com 58 px de respiro vertical e uma coluna para cartões e contato. A foto de abertura ganha recorte próprio com a muda no alto e texto na base. A faixa de atalhos passa de quatro colunas para duas.
- **Até 385 px.** O WhatsApp do cabeçalho vira um atalho de ícone de 44 px com nome acessível. Até 355 px, os filtros do blog ocupam duas colunas.

## Elevation & Depth

Fundos sólidos, divisórias finas e mudanças de cor definem a profundidade. Na abertura, um degradê escuro horizontal protege o texto à esquerda. Até 600 px, o degradê passa a escurecer de baixo para cima. A identificação da área atendida sobrepõe a foto do viveiro com a sombra suave `0 12px 28px #092a2030`.

## Shapes

Controles de ação têm cantos de 5 px. A identificação da área atendida usa 6 px, fotos avulsas usam 8 px e cartões usam 12 px com a imagem recortada junto à borda. Os filtros usam formato de cápsula de 50 px. Ícones usam traço com pontas e junções arredondadas.

## Components

- **Botões.** Altura mínima de 50 px no padrão, 44 px no cabeçalho e 46 px nas ações da abertura até 600 px. O botão lima clareia sob o ponteiro, o de contorno recebe preenchimento translúcido e o floresta escurece. O foco tem contorno de 3 px com afastamento de 5 px, em lima-clara sobre fundos escuros.
- **Navegação.** Links do cabeçalho usam a cor lima-clara e sublinhado de 2 px no estado atual e sob o ponteiro. O menu móvel abre sobre verde profundo e fecha ao selecionar um link ou pressionar Escape. A faixa lima usa ícones de traço, divisórias e foco interno verde profundo.
- **Filtros.** Controles de pelo menos 44 px de altura, com borda discreta em repouso. O filtro selecionado é preenchido em verde-floresta com texto branco.
- **Cartões.** Mudas usam superfície de papel, foto superior e link de consulta sublinhado. Artigos usam superfície branca, foto, categoria, tempo de leitura e resumo. Toda a área do cartão de artigo abre a leitura. O sublinhado dos links de ação engrossa sob o ponteiro.

## Do's and Don'ts

- Use texto escuro sobre preenchimentos em lima.
- Mantenha sublinhados nos links de ação dos cartões e contorno visível no foco por teclado.
- Reserve o âmbar ao detalhe do símbolo e ao ícone de localização.
- Preserve a leitura do título sobre a fotografia com o recorte e o degradê apropriados à largura da tela.
