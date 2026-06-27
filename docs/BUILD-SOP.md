# BUILD-SOP — russodev-site

> SOP de build do site premium do Russodev. **Documento autossuficiente**: uma sessão
> nova consegue construir a Fase 1 só com este arquivo, sem nenhum contexto extra.
> Leia 100% antes de escrever qualquer linha de código.

---

## 0. O que é este projeto

Site pessoal/portfólio premium do **Russodev** (João Russo) — posicionamento:
**Motion Designer · VFX · AI Orchestrator for Launches**.

- **Público-alvo:** times de produto / founders fazendo *launches* de fintech & SaaS.
- **Objetivo do site:** converter visitante premium em lead qualificado (mín. **$1.000**),
  mostrando craft (motion/VFX) + diferencial (AI cinematic) com estética minimalista cara.
- **Voz da marca:** anti-hype, técnica, honesta. **No AI slop.** Global (inglês) com base brasileira.

Não é um dashboard, não é um blog. É uma vitrine comercial enxuta e cinematográfica.

---

## 1. Referências (de onde veio cada decisão)

O design system abaixo é uma **síntese de dois sites**, analisados via inspeção de DOM/computed
styles. Não é cópia de nenhum — é a fusão refinada.

| Site | O que herdamos |
|------|----------------|
| **teejayartz.com** | Forma, cor, clima. Minimalismo radical (preto + 1 acento). Tipografia como imagem (display gigante, brutalista). Workflow por ferramenta. Pill de disponibilidade. Footer wordmark gigante. |
| **jhonattancristino.com** | Esqueleto comercial. Hero animado (starfield + ticker + bottom bar índice). Grid de projetos 3-col sem moldura. Ticker de prova social. CTA "Request a Project". About split. |

**Diferencial único do Russodev** (que nenhum dos dois tem): a camada **AI Cinematic
(Higgsfield/Magnific)** dentro do workflow, e tag `AI CINEMATIC` nos projetos.

---

## 2. Stack travada

| Camada | Escolha | Notas |
|--------|---------|-------|
| Framework | **Next.js 15 (App Router) + TypeScript** | SEO, otimização de mídia, deploy Vercel |
| Estilo | **Tailwind CSS** | Tokens do §3 mapeados no `tailwind.config.ts` |
| Reveal / UI motion | **Framer Motion** | Entradas de seção, stagger, hover |
| Scroll cinemático | **GSAP + ScrollTrigger** | Sequência scroll-driven do Workflow (Fase 2) |
| Smooth scroll | **Lenis** | O scroll "premium" suave dos dois refs |
| Fontes | **General Sans** (display/headings/CTA, Fontshare) + **Inter** (corpo/UI) | Ver §4 |
| Mídia | `next/image` + `<video>` lazy/poster | Reels sem travar load |
| Lead form | **Resend** via `app/api/lead/route.ts` | Fase 2 |
| Deploy | **Vercel** | Root Directory = raiz do repo |

Sem backend além da rota de email (Fase 2). Sem Framer. Sem CMS nesta fase (conteúdo em `src/content`).

---

## 3. Design system — Cores

Minimalismo radical: **fundo preto + UM acento lavanda**. Sem gradiente, sem segunda cor quente.
O laranja do Jhonattan foi **descartado** de propósito.

```css
:root {
  /* Superfícies */
  --bg:           #000000;  /* fundo principal (ambos refs usam preto puro) */
  --surface:      #0A0A0A;  /* banda do ticker / superfícies sutis */
  --cream:        #FAF5EA;  /* OPCIONAL — só 1 seção clara de respiro (About) */

  /* Acento — ÚNICO. Lavanda do Teejay, on-brand com o roxo do Russodev */
  --accent:       #DAD1FF;  /* títulos, links, wordmark, ponto de status */
  --accent-deep:  #8854FC;  /* hover / estado interativo (família roxa, não 2º hue) */

  /* Texto */
  --white:        #FFFFFF;
  --muted:        #8A8A8A;  /* corpo / parágrafos */
  --dim:          #575757;  /* labels secundários */

  /* Utilitários */
  --tag-bg:       rgba(255,255,255,0.20);  /* chips de categoria */
  --border:       rgba(255,255,255,0.10);  /* divisores sutis */
  --border-btn:   rgba(255,255,255,0.30);  /* borda de CTA outline */
  --footer-bg:    rgba(218,209,255,0.17);  /* fundo translúcido do footer (Teejay) */
  --pill-bg:      rgba(15,15,15,0.93);     /* pill de disponibilidade (Teejay) */
}
```

**Regra de ouro:** o lavanda aparece no momento certo, não em tudo. Hierarquia também por
**peso e opacidade**, não só por cor (lição do Teejay).

---

## 4. Design system — Tipografia

Stack **100% free, premium**. General Sans tem o espírito neo-grotesco do Helvetica Now Display
(que é pago e foi descartado por custo).

```css
:root {
  --font-display: "General Sans", sans-serif;  /* headings, CTA, wordmark — Fontshare */
  --font-ui:      "Inter", sans-serif;          /* corpo, UI, labels — next/font/google */
}
```

- **General Sans** — baixar de Fontshare (https://www.fontshare.com/fonts/general-sans),
  servir via `next/font/local` (woff2) ou `@font-face`. Pesos 200/400/500/700.
- **Inter** — via `next/font/google`.

### Escala (brutalista do Teejay, com tracking negativo do Jhonattan nos tamanhos grandes)

| Token | Tamanho | Peso | Tracking | Line-height | Uso |
|-------|---------|------|----------|-------------|-----|
| `display` | clamp(72px, 12vw, 147px) | 700/800 | -3% | 0.9 | Hero "RUSSODEV" |
| `wordmark` | clamp(200px, 35vw, 500px) | 700 | -2% | 0.8 | Footer decorativo |
| `h1` | 66px | 400/500 | -4% | 0.9 | Headings de seção |
| `h2` | 31px | 500 | -1% | 1.0 | Sub-headings |
| `card` | 28px | 400 | -1% | 1.05 | Título de ProjectCard |
| `body` | 16–18px | 400/500 | 0 | 1.2 | Parágrafos |
| `label` | 13–15px | 400/500 | 0 a -0.32px | 1.2 | UI, tags, nav (UPPERCASE) |

> O "salto" 18→31→66→147 (sem tamanhos intermediários) é o que cria a sensação de
> **brutalismo elegante**. Não suavize a escala.

---

## 5. Layout & componentes

- **Container:** ~1200px centralizado. **Nav:** altura 80px, padding horizontal 40px.
- **Hero:** assimétrico/brutalista (Teejay). **Work:** grid 3-col sem moldura (Jhonattan).
- **Espaçamento generoso** — áreas vazias reforçam o premium.

### Componentes a construir (`src/components`)

| Componente | Origem | Especificação resumida |
|------------|--------|------------------------|
| `Container`, `Section` | base | wrappers de largura/spacing |
| `Button` | base | variantes primário / ghost |
| `Reveal` | base | wrapper Framer Motion (fade+rise on scroll) |
| `AvailabilityPill` | Teejay | `radius 22px / h 44px`, `bg --pill-bg`, `●` lavanda + texto UPPERCASE ("2 SPOTS LEFT") |
| `CtaRequest` | Jhonattan | pill outline (`radius 38px / h 50px`, `border --border-btn`) + círculo seta "→" 50px separado |
| `ClientTicker` | Jhonattan | banda `--surface`, marquee infinito, item = avatar 32px + nome + métrica (peso 200) |
| `ProjectCard` | Jhonattan | thumb 16/9 `radius 8px` + tags chips + título `--font-display` 28px + `↗`. Hover = play do `<video>` preview |
| `ServicesAccordion` | Teejay | itens com `border-top --border`; ativo expande parágrafo; diferenciação por opacidade |
| `FooterWordmark` | Teejay | wordmark gigante "RUSSODEV" `--accent`, overflow hidden |

---

## 6. Mapa de seções + faseamento

**Fase 1 = seções 1–4.** Fase 2 = 5–9. Construa só a Fase 1 nesta primeira sessão.

| # | Seção | Fase | Conteúdo |
|---|-------|------|----------|
| 1 | **Foundation** | 1 | Scaffold Next.js, tokens (§3/§4), Tailwind, fontes, Lenis, nav (logo + CtaRequest), footer base, layout shell, ruído/grão sutil opcional |
| 2 | **Hero** | 1 | "RUSSODEV" display gigante + bg animado (starfield/partículas canvas leve) + ticker topo + bottom bar índice "MOTION · VFX · AI ORCHESTRATOR FOR LAUNCHES · SCROLL · REQUEST A PROJECT" + `AvailabilityPill` |
| 3 | **Client Ticker** | 1 | `ClientTicker` com prova social: Shown Media, Slash, HockeyStack + métricas/resultados |
| 4 | **Selected Work** | 1 | Grid 3-col de `ProjectCard`. Tags: `MOTION` / `VFX` / `AI CINEMATIC`. Dados em `src/content/projects.ts` (placeholders) |
| 5 | Workflow / Process | 2 | Scroll-driven GSAP + `ServicesAccordion`: Pré-produção → Motion (AE/C4D) → VFX → AI Cinematic (Higgsfield/Magnific) → Pós (Resolve) |
| 6 | Services / Pricing | 2 | Tiers $800 / $1.500 / $3.000+ |
| 7 | About | 2 | Split grid + foto + heading brutalista + body + location São Paulo. Fundo `--cream` opcional |
| 8 | Request a Project | 2 | `CtaRequest` → form premium multi-step, **mín. $1.000**, budget/deadline/tipo, envio via Resend |
| 9 | Footer | 2 | `FooterWordmark` + nav/social/copyright |

---

## 7. Estrutura de arquivos esperada

```
russodev-site/
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── src/
│   ├── app/
│   │   ├── layout.tsx        # fontes, Lenis, metadata/SEO, grão
│   │   ├── page.tsx          # compõe Hero + ClientTicker + Work (Fase 1)
│   │   ├── globals.css
│   │   └── api/lead/route.ts # Resend (Fase 2)
│   ├── components/
│   │   ├── layout/           # Nav, Footer, Container, Section
│   │   ├── primitives/       # Button, Reveal, AvailabilityPill, CtaRequest, ClientTicker
│   │   ├── hero/Hero.tsx
│   │   └── work/Work.tsx, ProjectCard.tsx
│   ├── lib/                  # lenis.ts, motion presets
│   ├── styles/tokens.css     # variáveis do §3/§4
│   └── content/projects.ts   # dados dos projetos (placeholder)
└── public/                   # fontes General Sans, logos clientes, posters/reels
```

---

## 8. Conteúdo / assets (placeholders na Fase 1)

`src/content/projects.ts` usa dados placeholder estruturados. João fornece depois:
- Reels/thumbnails reais (Slash Twin $100M Series C, HockeyStack Launch, etc.)
- Bio final + foto
- Lista de clientes do ticker + métricas
- Domínio
- Email de destino dos leads + `RESEND_API_KEY`

Nada disso bloqueia a Fase 1.

---

## 9. Verificação (Definition of Done — Fase 1)

1. `npm install && npm run dev` → `localhost:3000`, Hero + ClientTicker + Work renderizam.
2. Smooth scroll (Lenis) e reveals (Framer Motion) funcionando.
3. `npm run build` passa sem erro de tipo.
4. Responsivo: Hero legível no mobile, grid de Work colapsa pra 1 coluna.
5. Lighthouse rápido: Performance/SEO no verde.
6. Deploy preview na Vercel → link pra João validar look & feel **antes** da Fase 2.

Só avança pra Fase 2 após o OK do João no preview.

---

## 10. Fora de escopo (Fase 1)

Workflow scroll section, Services/Pricing, About, form Request-a-Project + Resend, case studies
individuais, mídia real, domínio. Tudo isso é **Fase 2**.
