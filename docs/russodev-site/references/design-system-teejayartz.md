# Design System — Referência Teejayartz
> Análise realizada em teejayartz.com · Gerado em 27/06/2026

---

## 🎨 Paleta de Cores

O site usa uma paleta extremamente enxuta, com apenas 5 cores reais em toda a interface.

| Token sugerido | Valor HEX / RGB | Uso |
|---|---|---|
| `--color-bg` | `#000000` | Fundo principal da página |
| `--color-footer-bg` | `rgba(218, 209, 255, 0.17)` | Fundo da seção footer |
| `--color-accent` | `#DAD1FF` · `rgb(218, 209, 255)` | Cor principal: títulos, links, elementos visuais |
| `--color-text-muted` | `#8A8A8A` · `rgb(138, 138, 138)` | Texto de corpo / parágrafos descritivos |
| `--color-text-dim` | `#575757` · `rgb(87, 87, 87)` | Labels secundários ("BASED", "EDITING") |
| `--color-text-white` | `#FFFFFF` | Títulos de accordion ativos |
| `--color-pill-bg` | `rgba(15, 15, 15, 0.93)` | Fundo do botão CTA tipo pill |

### CSS Variables sugeridas

```css
:root {
  --color-bg:          #000000;
  --color-footer-bg:   rgba(218, 209, 255, 0.17);
  --color-accent:      #DAD1FF;
  --color-text-muted:  #8A8A8A;
  --color-text-dim:    #575757;
  --color-text-white:  #FFFFFF;
  --color-pill-bg:     rgba(15, 15, 15, 0.93);
}
```

> **Insight de identidade:** o lavanda `#DAD1FF` funciona como a única cor de destaque — usada simultaneamente como cor de texto dos headlines, do rodapé gigante e dos elementos decorativos. Sem laranja, sem azul, sem gradientes.

---

## 🔤 Tipografia

O site usa exclusivamente a família **Helvetica Now Display** (fonte premium), com variações de peso bem definidas por hierarquia. O fallback é `sans-serif`.

### Família tipográfica

```css
font-family: "Helvetica Now Display Extra Bold", sans-serif; /* weight: 800 */
font-family: "Helvetica Now Display Bold", sans-serif;       /* weight: 700 */
font-family: "Helvetica Now Display Medium", sans-serif;     /* weight: 500 */
font-family: "Helvetica Now Display Regular", sans-serif;    /* weight: 400 */
font-family: "Helvetica Now Display Light", sans-serif;      /* weight: 300 */
```

> **Alternativas gratuitas similares:** Inter, Figtree ou DM Sans (Google Fonts) se aproximam bem do espírito.

### Escala tipográfica

| Elemento | Tamanho | Peso | Cor | Observação |
|---|---|---|---|---|
| Hero Display ("AAA", "MOTION") | `147px` | `800` Extra Bold | `#DAD1FF` | Line-height ~90% |
| Footer Wordmark ("ARTz") | `~496px` | `700` Bold | `#DAD1FF` | Decorativo gigante |
| Subtítulo hero ("rtz") | `38px` | `400` Regular | `#DAD1FF` | Posicionado inline lateral |
| Section heading ("This is art") | `31px` | `500` Medium | `#DAD1FF` | Letter-spacing: `-0.93px` |
| Footer links ("Imprint", "Contact") | `32px` | `400` Regular | `#DAD1FF` | Letter-spacing: `0.96px` |
| Accordion title ativo ("Tech = Art") | `18px` | `700` Bold | `#FFFFFF` | — |
| Accordion title inativo | `18px` | `700` Bold | `#FFFFFF` | Opacidade reduzida visualmente |
| Corpo de texto (parágrafos) | `18px` | `500` Medium | `#8A8A8A` | Line-height: `1.2x` (21.6px) |
| Labels secundários ("BASED") | `18px` | `400` Regular | `#575757` | — |
| Nav / UI labels | `15px` | `400` Regular | `#DAD1FF` | — |
| Status text ("2 spots left") | `16px` | `400` Regular | `#8A8A8A` | — |

### CSS Variables tipográficas sugeridas

```css
:root {
  /* Font sizes */
  --fs-display:   147px;
  --fs-hero-sub:  38px;
  --fs-h1:        31px;
  --fs-h2:        32px;
  --fs-h3:        18px;
  --fs-body:      18px;
  --fs-label:     16px;
  --fs-nav:       15px;

  /* Font weights */
  --fw-extrabold: 800;
  --fw-bold:      700;
  --fw-medium:    500;
  --fw-regular:   400;
  --fw-light:     300;

  /* Line heights */
  --lh-display:   0.9;
  --lh-heading:   1.2;
  --lh-body:      1.2;
}
```

> **Padrão identificado:** a escala não é linear — há um salto dramático do `18px` funcional para o `31px` do heading e depois para `147px` display. Sem tamanhos intermediários. Isso cria a sensação de brutalismo elegante.

---

## 📐 Espaçamento & Layout

- **Container máximo:** `1200px` com centralização
- **Layout base:** Flexbox (`display: flex`) — sem CSS Grid aparente
- **Conteúdo:** posicionado à esquerda (~`280px` a partir da borda, ~23% do viewport)
- **Gap padrão de componentes:** `10px` (gap interno de flex containers)
- **Espaçamento do pill/button:** `padding: 0px 16px` · `height: 44px`

### CSS Variables de espaçamento sugeridas

```css
:root {
  --container-max:   1200px;
  --spacing-xs:      4px;
  --spacing-sm:      8px;
  --spacing-md:      16px;
  --spacing-lg:      24px;
  --spacing-xl:      48px;
  --spacing-2xl:     96px;
  --radius-pill:     22px;
  --height-cta:      44px;
}
```

---

## 🧩 Componentes

### 1. Pill de disponibilidade / CTA principal

```css
.cta-pill {
  background: rgba(15, 15, 15, 0.93);
  border-radius: 22px;
  padding: 0px 16px;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 400;
  color: #FFFFFF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Ponto de status (●) */
.cta-pill::before {
  content: "●";
  color: #DAD1FF;
  font-size: 8px;
}
```

**Estrutura visual:**
- Ponto decorativo `●` em `#DAD1FF` à esquerda
- Texto em caps ("CONTACT ME!")
- Ao lado (fora do pill): texto auxiliar muted ("2 spots left in june") em `#8A8A8A`

---

### 2. Accordion de serviços

```css
.accordion-item {
  border-top: 1px solid rgba(218, 209, 255, 0.15);
  padding: 16px 0;
}

.accordion-title {
  font-size: 18px;
  font-weight: 700;
  color: #FFFFFF;
}

.accordion-title--inactive {
  opacity: 0.4; /* aparência visual de inativo */
}

.accordion-body {
  font-size: 18px;
  font-weight: 500;
  color: #8A8A8A;
  line-height: 1.2;
  margin-top: 12px;
}
```

**Comportamento:** itens inativos exibem apenas o título. O item ativo expande e mostra o parágrafo descritivo. A interação é sutil — sem animações agressivas.

---

### 3. Hero tipográfico

```css
.hero-display {
  font-size: 147px;
  font-weight: 800;
  color: #DAD1FF;
  line-height: 0.9;
  letter-spacing: normal;
}

.hero-subtitle-inline {
  font-size: 38px;
  font-weight: 400;
  color: #DAD1FF;
  /* posicionado lateralmente ao lado de uma das palavras */
}
```

**Estrutura visual:**
- Linha 1: "AAA" (display) + "rtz" (subtítulo inline à direita)
- Linha 2: "MOTION" (display)
- Abaixo: labels muted em `18px` com prefixo em `#575757` e sufixo em `#DAD1FF`

---

### 4. Footer Wordmark

```css
.footer-section {
  background: rgba(218, 209, 255, 0.17);
  overflow: hidden;
  position: relative;
}

.footer-wordmark {
  font-size: clamp(200px, 35vw, 500px);
  font-weight: 700;
  color: #DAD1FF;
  line-height: 0.8;
  /* texto ocupa toda a largura — decorativo */
}

.footer-nav {
  font-size: 32px;
  font-weight: 400;
  color: #DAD1FF;
  letter-spacing: 0.96px;
  text-align: right;
}
```

---

### 5. Navegação

```css
.nav {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  font-size: 15px;
  font-weight: 400;
  color: #DAD1FF;
  text-decoration: none;
}
```

---

## ✨ Princípios de Design Identificados

### 1. Minimalismo radical com uma cor de acento
Tudo é preto + um único lavanda (`#DAD1FF`). Sem backgrounds coloridos por seção, sem gradientes, sem sombras visíveis.

### 2. Tipografia como elemento visual
Os tamanhos extremos (`147px`, `496px`) servem como "imagens". O texto **é** o design — não há necessidade de ilustrações ou fotografias na estrutura principal.

### 3. Hierarquia por peso e opacidade, não por cor
Itens ativos vs. inativos usam o mesmo tamanho/fonte, diferenciados apenas pela opacidade percebida e pela presença/ausência de conteúdo expandido.

### 4. Espaçamento generoso
Grandes áreas vazias — especialmente entre o hero e o CTA — reforçam a sensação premium e respiração visual.

### 5. Layout split implícito
O conteúdo se divide em ~50/50: copy e UI à esquerda, screenshot/demo à direita. Sem bordas ou divisores — a separação é apenas pelo conteúdo.

### 6. Anti-convencional intencional
Elementos como o "rtz" posicionado lateralmente ao "AAA" e o wordmark gigante no rodapé comunicam confiança criativa. Não há medo de "desperdiçar espaço" ou usar fontes que dominam a tela inteira.

---

## 📦 Arquivo de tokens completo (CSS)

```css
/* ================================
   DESIGN SYSTEM — REF. TEEJAYARTZ
   ================================ */

:root {

  /* === CORES === */
  --color-bg:          #000000;
  --color-footer-bg:   rgba(218, 209, 255, 0.17);
  --color-accent:      #DAD1FF;
  --color-text-muted:  #8A8A8A;
  --color-text-dim:    #575757;
  --color-text-white:  #FFFFFF;
  --color-pill-bg:     rgba(15, 15, 15, 0.93);

  /* === TIPOGRAFIA — FAMÍLIA === */
  --font-display:  "Helvetica Now Display Extra Bold", sans-serif;
  --font-bold:     "Helvetica Now Display Bold", sans-serif;
  --font-medium:   "Helvetica Now Display Medium", sans-serif;
  --font-regular:  "Helvetica Now Display Regular", sans-serif;
  --font-light:    "Helvetica Now Display Light", sans-serif;

  /* === TIPOGRAFIA — TAMANHOS === */
  --fs-display:  147px;
  --fs-hero-sub: 38px;
  --fs-h1:       31px;
  --fs-h2:       32px;
  --fs-h3:       18px;
  --fs-body:     18px;
  --fs-label:    16px;
  --fs-nav:      15px;

  /* === TIPOGRAFIA — PESOS === */
  --fw-extrabold: 800;
  --fw-bold:      700;
  --fw-medium:    500;
  --fw-regular:   400;
  --fw-light:     300;

  /* === ESPAÇAMENTO === */
  --spacing-xs:  4px;
  --spacing-sm:  8px;
  --spacing-md:  16px;
  --spacing-lg:  24px;
  --spacing-xl:  48px;
  --spacing-2xl: 96px;

  /* === LAYOUT === */
  --container-max: 1200px;
  --radius-pill:   22px;
  --height-cta:    44px;
}
```

---

*Análise feita via inspeção de DOM e computed styles · teejayartz.com*
