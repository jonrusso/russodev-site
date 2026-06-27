# Design System — Referência Jhonattan Cristino
> Análise realizada em jhonattancristino.com · Gerado em 27/06/2026

---

## 🌐 Visão Geral

Site de portfólio de motion designer com abordagem **dark mode total**, personalidade forte e hierarquia visual clara. Usa duas famílias tipográficas bem distintas: **Clash Display** (títulos elegantes com tracking negativo) e **Inter / Satoshi** (UI e texto funcional). A identidade visual comunica: profissionalismo premium, foco em resultado e identidade de estúdio criativo.

Contrasta diretamente com Teejay (que usa lavanda sobre preto e tipografia heroica) — aqui o foco é na **apresentação de portfólio com grid de projetos**, fundo preto/escuro puro, detalhe em laranja vibrante e elementos tipográficos com tracking negativo marcante.

---

## 🎨 Paleta de Cores

### Tokens de cor extraídos do código fonte

| Token | Valor | Uso |
|---|---|---|
| `--color-accent-primary` | `#FF6017` | Cor de destaque principal (laranja vibrante) |
| `--color-accent-hover` | `#FF7738` | Variação de hover do laranja |
| `--color-bg` | `#000000` / `#0A0A0A` | Fundo principal da página |
| `--color-surface` | `#141414` | Superfície do ticker/banda de clientes |
| `--color-cream` | `#FAF5EA` | Crème claro — fundo da seção hero (off-white quente) |
| `--color-text-primary` | `#FFFFFF` | Texto principal em fundos escuros |
| `--color-text-secondary` | `#FAF5EA` | Texto em cards de projeto |
| `--color-text-muted` | `#ABA59A` · `rgb(171, 165, 154)` | Labels secundários ("FROM", "TO THE") |
| `--color-text-dim` | `#E3E3E3` · `rgb(227, 227, 227)` | Texto de contagens (subscribers) |
| `--color-text-inactive` | `#858585` | Links de nav no footer em estado inativo |
| `--color-copyright` | `rgba(255,255,255,0.6)` | Texto de copyright rodapé |
| `--color-tag-bg` | `rgba(255,255,255,0.2)` | Fundo translúcido das tags de categoria |

### Opacidades de branco usadas (para camadas)

```
rgba(255,255,255,0.05)  →  --token white 5%
rgba(255,255,255,0.10)  →  --token white 10%
rgba(255,255,255,0.30)  →  --token white 30%
rgba(255,255,255,0.50)  →  --token white 50%
rgba(255,255,255,0.80)  →  --token white 80%
```

### CSS Variables sugeridas

```css
:root {
  --color-accent:          #FF6017;
  --color-accent-hover:    #FF7738;
  --color-bg:              #000000;
  --color-surface:         #0A0A0A;
  --color-cream:           #FAF5EA;
  --color-text-primary:    #FFFFFF;
  --color-text-secondary:  #FAF5EA;
  --color-text-muted:      #ABA59A;
  --color-text-dim:        #E3E3E3;
  --color-text-inactive:   #858585;
  --color-copyright:       rgba(255, 255, 255, 0.6);
  --color-tag-bg:          rgba(255, 255, 255, 0.2);
}
```

> **Insight de identidade:** o laranja `#FF6017` é a única cor quente e aparece apenas em elementos de ação/destaque (hover states, ícones de redes sociais). O resto é inteiramente preto, branco e crème. Isso cria um contraste brutal no momento certo.

---

## 🔤 Tipografia

O site usa **3 famílias tipográficas com funções bem definidas**, o que resulta em uma hierarquia extremamente clara.

### Famílias tipográficas

```
Clash Display  → Títulos e headings (display)
Inter          → UI, taglines, footer, labels funcionais
Satoshi        → Botões CTA
Inter Display  → Labels de seção ("ABOUT")
```

> **Clash Display** é gratuita (The Pangram Pangram Foundry). **Satoshi** também é gratuita (Fontshare). **Inter** é Google Fonts.

### Escala tipográfica completa

| Elemento | Tamanho | Peso | Família | Cor | Obs. |
|---|---|---|---|---|---|
| **Section heading** ("Projects") | `120px` | `400` | Clash Display | `#FFFFFF` | Letter-spacing: `-4.8px` · Line-height: `96px` (0.8x) |
| **Hero name** ("Jhonattan Cristino") | `66px` | `400` | Clash Display | `#FFFFFF` | Letter-spacing: `-2.64px` · Line-height: `59.4px` (0.9x) |
| **Project card title** | `28px` | `400` | Clash Display | `#FAF5EA` | Letter-spacing: `-0.28px` |
| **UI tagline** ("ART DESIGN AND MOTION DESIGN") | `16px` | `400` | Inter | `#FFFFFF` | Uppercase · Letter-spacing: `-0.32px` |
| **Scroll / Work With Me** | `16px` | `400` | Inter | `#FFFFFF` | Uppercase · Letter-spacing: `-0.32px` |
| **About label** ("ABOUT") | `14px` | `400` | Inter Display | `#000000` | Letter-spacing: `-0.35px` |
| **Muted label** ("FROM", "TO THE") | `14px` | `500` | Inter | `#ABA59A` | Uppercase · Letter-spacing: `-0.28px` |
| **Footer nav links** | `16px` | `400` | Inter | `#FFFFFF` / `#858585` | Ativo branco, inativo cinza |
| **Copyright** | `14px` | `400` | Inter Display | `rgba(255,255,255,0.6)` | — |
| **Client name** (ticker) | `13px` | `400` | Inter | `#FFFFFF` | — |
| **Subscriber count** (ticker) | `13px` | `200` | Inter | `#E3E3E3` | Font-weight ultrafino |
| **CTA button label** | `15px` | `500` | Satoshi | `#FAF5EA` | Uppercase |
| **About body text** | `13px` | `400` | Inter | `#FFFFFF` | Uppercase · Letter-spacing: `-0.26px` |

### Padrão de tracking negativo (Clash Display)

| Tamanho | Letter-spacing | Relação |
|---|---|---|
| `120px` | `-4.8px` | `-4%` |
| `66px` | `-2.64px` | `-4%` |
| `28px` | `-0.28px` | `-1%` |

> **Insight:** Clash Display é sempre usada com tracking negativo de exatamente `-4%` nos tamanhos grandes. Isso é o que cria a "cola" visual entre as letras e dá o peso de display.

### CSS Variables tipográficas sugeridas

```css
:root {
  /* Famílias */
  --font-display:  "Clash Display", sans-serif;
  --font-ui:       "Inter", sans-serif;
  --font-cta:      "Satoshi", sans-serif;
  --font-label:    "Inter Display", sans-serif;

  /* Tamanhos */
  --fs-hero-xl:    120px;
  --fs-hero-lg:    66px;
  --fs-h2:         28px;
  --fs-body:       16px;
  --fs-label:      14px;
  --fs-cta:        15px;
  --fs-small:      13px;

  /* Pesos */
  --fw-ultralight: 200;
  --fw-regular:    400;
  --fw-medium:     500;

  /* Letter spacings */
  --ls-display-xl: -4.8px;
  --ls-display-lg: -2.64px;
  --ls-display-sm: -0.28px;
  --ls-ui:         -0.32px;
  --ls-label:      -0.35px;
}
```

---

## 📐 Espaçamento & Layout

- **Layout base:** Flexbox (`display: flex`) com colunas implícitas
- **Nav padding:** `10px 40px 0px` (horizontal 40px)
- **Nav height:** `80px`
- **Footer padding:** `90px 0px` (generoso vertical)
- **CTA button padding:** `15px 20px`
- **CTA button height:** `50px`
- **CTA border-radius:** `38px` (pill)
- **Arrow circle button:** `50×50px` · `border-radius: 50%`
- **Tag chip padding:** `6px 10px` · `border-radius: 20px`

### CSS Variables de espaçamento sugeridas

```css
:root {
  --spacing-xs:    4px;
  --spacing-sm:    8px;
  --spacing-md:    16px;
  --spacing-lg:    24px;
  --spacing-xl:    40px;
  --spacing-2xl:   80px;
  --spacing-3xl:   90px;

  --nav-height:    80px;
  --nav-px:        40px;

  --radius-tag:    20px;
  --radius-pill:   38px;
  --radius-circle: 50%;

  --btn-height:    50px;
  --btn-px:        20px;
  --btn-py:        15px;
}
```

---

## 🧩 Componentes

### 1. CTA Button — "REQUEST A PROJECT"

Dois elementos separados lado a lado: um pill de texto + um círculo com seta.

```css
/* Pill principal */
.cta-pill {
  display: flex;
  align-items: center;
  border-radius: 38px;
  padding: 15px 20px;
  height: 50px;
  border: 1px solid rgba(255, 255, 255, 0.3); /* borda sutil visível */
  background: transparent;
  color: #FAF5EA;
  font-family: "Satoshi", sans-serif;
  font-size: 15px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  cursor: pointer;
}

/* Círculo de seta */
.cta-arrow-circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  cursor: pointer;
}
```

**Estrutura visual:**
- Pill com texto "REQUEST A PROJECT" à esquerda
- Círculo com seta "→" separado à direita
- Ambos com borda translúcida, fundo transparente

---

### 2. Tag / Chip de categoria

```css
.tag-chip {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 6px 10px;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #FFFFFF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: inline-flex;
  align-items: center;
}
```

**Uso:** aparece acima de cada card de projeto (ex: "ART DIRECTION", "MOTION DESIGN", "VIDEO EDITING"). Background branco com 20% de opacidade sobre o fundo escuro.

---

### 3. Project Card

```css
.project-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  text-decoration: none;
}

.project-card__thumbnail {
  width: 100%;
  aspect-ratio: 16/9; /* aprox. — altura ~358px */
  overflow: hidden;
  border-radius: 8px; /* borda suave nos thumbs */
}

.project-card__tags {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.project-card__title {
  font-family: "Clash Display", sans-serif;
  font-size: 28px;
  font-weight: 400;
  color: #FAF5EA;
  letter-spacing: -0.28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project-card__title::after {
  content: "↗";
  font-size: 18px;
  color: #FAF5EA;
}
```

**Layout dos cards:** 3 colunas em desktop, com gap entre eles. Cards têm thumbnail, tags, e título com ícone de link externo (↗).

---

### 4. Client Ticker Band

Banda horizontal escura (`#0A0A0A`) com logos/nomes de clientes em scroll contínuo (marquee animation).

```css
.ticker-band {
  background: #0A0A0A;
  padding: 16px 0;
  overflow: hidden;
  white-space: nowrap;
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 32px;
}

.ticker-item__name {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #FFFFFF;
}

.ticker-item__count {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 200; /* ultrafino */
  color: #E3E3E3;
}

/* Avatar circular */
.ticker-item__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
}
```

---

### 5. Navegação

```css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 40px 0;
  height: 80px;
  position: relative;
  background: transparent;
}

/* Logo - JC com borda/box */
.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  /* O logo "JC" está em uma caixa com borda */
}

/* Hamburger menu (duas linhas horizontais) */
.nav-hamburger {
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
}
.nav-hamburger span {
  width: 28px;
  height: 2px;
  background: #FFFFFF;
}
```

---

### 6. Hero Section

```css
.hero {
  position: relative;
  background: #000000;
  min-height: 100vh;
  overflow: hidden;
}

/* Background animado com partículas/ruído — efeito starfield */
/* Implementado via canvas ou CSS noise texture */

/* Ticker horizontal na parte superior */
.hero-ticker-top {
  display: flex;
  justify-content: space-between;
  padding: 0 40px;
  overflow: hidden;
}
.hero-ticker-top span {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: -0.32px;
}

/* Nome principal */
.hero-name {
  font-family: "Clash Display", sans-serif;
  font-size: 66px;
  font-weight: 400;
  color: #FFFFFF;
  letter-spacing: -2.64px;
  line-height: 0.9;
  position: absolute;
  bottom: 120px;
  left: 40px;
}

/* Bottom bar */
.hero-bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.hero-bottom-bar span {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #FFFFFF;
  text-transform: uppercase;
  letter-spacing: -0.32px;
}
```

**Efeito especial:** o hero exibe uma palavra gigante animada no centro ("SHOWREEL", depois o nome em fundo starfield/partículas). Isso é gerado via canvas/WebGL, não CSS puro.

---

### 7. About Section

```css
.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  padding: 80px 40px;
  background: #000000;
}

.about-label {
  font-family: "Inter Display", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #000000; /* cor de tema claro — está em seção com fundo claro */
  letter-spacing: -0.35px;
  text-transform: uppercase;
}

.about-heading {
  font-family: "Clash Display", sans-serif;
  font-size: 66px;
  font-weight: 400;
  color: #FFFFFF;
  letter-spacing: -2.64px;
  line-height: 0.9;
}

.about-body {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #FFFFFF;
  text-transform: uppercase;
  letter-spacing: -0.26px;
  line-height: 1.5;
}

.about-location {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #ABA59A;
  text-transform: uppercase;
  letter-spacing: -0.28px;
}

.about-location strong {
  color: #FFFFFF;
  font-weight: 700;
}

.about-photo {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}
```

---

### 8. Footer

```css
.footer {
  padding: 90px 40px;
  background: #000000;
  display: grid;
  grid-template-rows: auto auto auto;
  gap: 40px;
}

.footer-logo {
  /* Logo JC */
}

.footer-nav {
  display: flex;
  gap: 32px;
}
.footer-nav a {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #858585; /* inativo */
  text-transform: uppercase;
  text-decoration: none;
}
.footer-nav a.active,
.footer-nav a:hover {
  color: #FFFFFF;
}

.footer-social {
  display: flex;
  gap: 24px;
  align-items: center;
}

.footer-copyright {
  font-family: "Inter Display", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.6);
}
```

---

## ✨ Princípios de Design Identificados

### 1. Dual-mode visual: escuro animado → escuro estático
O hero é todo animado (partículas, ticker horizontal, nome em fundo estrelado). Ao rolar, tudo se torna estático. Essa transição cria uma experiência de "entrada" memorável sem precisar de uma splash screen.

### 2. Clash Display como assinatura visual
Toda vez que aparece Clash Display com tracking `-4%`, o site "grita" portfólio premium. A fonte é gratuita mas tem presença de display caro — essa é a escolha mais inteligente do site.

### 3. Separação clara de camadas tipográficas
- **Clash Display** = impacto, headings, identidade
- **Inter** = funcional, legível, UI
- **Satoshi** = CTAs, apenas quando se quer clicar

Nunca se misturam no mesmo nível hierárquico.

### 4. Grid de projetos sem moldura
Os cards não têm border, shadow ou fundo próprio — a separação vem apenas do espaçamento e do thumbnail. Isso mantém a leveza mesmo com muitos projetos.

### 5. Tags de categoria como metadados, não decoração
Os chips "ART DIRECTION" / "MOTION DESIGN" aparecem sempre acima do título do card e funcionam como filtro visual antes mesmo do usuário ler o nome.

### 6. Bottom bar informativa no hero
A barra inferior do hero ("ART DESIGN AND MOTION DESIGN" · "SCROLL TO EXPLORE" · "WORK WITH ME") funciona como um index sempre visível — dá contexto, convite e ação em uma linha só.

### 7. Laranja reservado para hover e ação
O laranja `#FF6017` quase não aparece no estado padrão. Surge nos hovers e em ícones sociais — isso aumenta drasticamente seu impacto quando aparece.

### 8. Ticker de social proof
A banda de clientes com avatares e contagem de subscribers é uma prova social implícita e elegante. Não é um "depoimento", é um dado concreto mostrado em movimento.

---

## 📦 Arquivo de tokens completo (CSS)

```css
/* =========================================
   DESIGN SYSTEM — REF. JHONATTAN CRISTINO
   ========================================= */

:root {

  /* === CORES === */
  --color-accent:         #FF6017;
  --color-accent-hover:   #FF7738;
  --color-bg:             #000000;
  --color-surface:        #0A0A0A;
  --color-cream:          #FAF5EA;
  --color-text-primary:   #FFFFFF;
  --color-text-secondary: #FAF5EA;
  --color-text-muted:     #ABA59A;
  --color-text-dim:       #E3E3E3;
  --color-text-inactive:  #858585;
  --color-copyright:      rgba(255, 255, 255, 0.6);
  --color-tag-bg:         rgba(255, 255, 255, 0.2);
  --color-border-subtle:  rgba(255, 255, 255, 0.1);
  --color-border-btn:     rgba(255, 255, 255, 0.3);

  /* === TIPOGRAFIA — FAMÍLIAS === */
  --font-display: "Clash Display", sans-serif;
  --font-ui:      "Inter", sans-serif;
  --font-cta:     "Satoshi", sans-serif;
  --font-label:   "Inter Display", sans-serif;

  /* === TIPOGRAFIA — TAMANHOS === */
  --fs-display-xl: 120px;
  --fs-display-lg: 66px;
  --fs-h2:         28px;
  --fs-body-lg:    16px;
  --fs-cta:        15px;
  --fs-label:      14px;
  --fs-small:      13px;

  /* === TIPOGRAFIA — PESOS === */
  --fw-ultralight: 200;
  --fw-regular:    400;
  --fw-medium:     500;
  --fw-bold:       700;

  /* === LETTER SPACINGS === */
  --ls-display-xl: -4.8px;   /* 120px * -4% */
  --ls-display-lg: -2.64px;  /* 66px * -4% */
  --ls-display-sm: -0.28px;  /* 28px * -1% */
  --ls-ui:         -0.32px;
  --ls-label:      -0.35px;

  /* === ESPAÇAMENTO === */
  --spacing-xs:  4px;
  --spacing-sm:  8px;
  --spacing-md:  16px;
  --spacing-lg:  24px;
  --spacing-xl:  40px;
  --spacing-2xl: 80px;
  --spacing-3xl: 90px;

  /* === LAYOUT === */
  --nav-height:     80px;
  --nav-px:         40px;
  --radius-tag:     20px;
  --radius-pill:    38px;
  --radius-circle:  50%;
  --radius-card:    8px;
  --btn-height:     50px;
  --btn-px:         20px;
  --btn-py:         15px;
}
```

---

## 🔁 Comparativo rápido: Jhonattan vs Teejay

| Aspecto | Teejay | Jhonattan |
|---|---|---|
| **Fundo** | Preto puro | Preto puro |
| **Cor de destaque** | Lavanda `#DAD1FF` | Laranja `#FF6017` |
| **Tipografia display** | Helvetica Now (paga) | Clash Display (grátis) |
| **Sensação** | Arte conceitual / brutalismo | Portfólio profissional / estúdio |
| **Layout** | Assimétrico, uma coluna | Grid estruturado, 3 colunas |
| **Hierarquia** | Peso e opacidade | Tamanho e família |
| **Prova social** | Não tem | Ticker de clientes |
| **CTA** | Pill dark quasi-preto | Pill outline transparente + círculo |

---

*Análise feita via inspeção de DOM e computed styles · jhonattancristino.com*
