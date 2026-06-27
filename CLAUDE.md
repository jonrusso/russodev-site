# CLAUDE.md — russodev-site

> Protocolo operacional do site público do Russodev. Este arquivo é o primeiro
> que toda sessão lê. Copie-o para a **raiz** do repo `russodev-site`.

## Antes de QUALQUER trabalho

1. Leia `docs/BUILD-SOP.md` **por inteiro**. Ele é a fonte da verdade do design e do escopo.
2. Trabalhe em fases. **Fase 1 = Foundation + Hero + Client Ticker + Selected Work.** Não pule pra Fase 2 sem o OK do João no preview da Vercel.

## O que este repo é

Site pessoal/portfólio premium do Russodev — **Motion Designer · VFX · AI Orchestrator for Launches**.
Next.js 15 (App Router) + TypeScript + Tailwind + Framer Motion + GSAP + Lenis. Deploy na Vercel.

**Este repo é público-facing.** Nunca traga código, tokens, IPs, ou qualquer coisa do
ecossistema interno (`russodev-ops`, vault, SSH bridge). Mantenha-o limpo e auto-contido.

## Stack travada (não trocar sem perguntar)

Next.js 15 · Tailwind · Framer Motion · GSAP/ScrollTrigger · Lenis · Resend (lead form, Fase 2).
Fontes: **General Sans** (display, Fontshare) + **Inter** (corpo). Detalhes no BUILD-SOP §2/§4.

## Design tokens (resumo — detalhe no BUILD-SOP §3/§4)

- Fundo `#000000`. Acento **único** lavanda `#DAD1FF` (hover `#8854FC`). Sem laranja, sem gradiente.
- Texto: `#FFFFFF` / `#8A8A8A` / `#575757`.
- Tipografia brutalista: display gigante, line-height 0.8–0.9, tracking negativo nos grandes.
- Minimalismo radical: um só acento, hierarquia por peso + opacidade, respiro generoso.

## Convenção de commit

```
<type>: <descrição curta>

[corpo opcional]
```
Tipos: `feat`, `fix`, `refactor`, `chore`, `docs`. Commits pequenos e focados.

## Regras

- Não misturar nada de ops interno aqui.
- Conteúdo em `src/content/` (placeholders até João mandar mídia real). Não invente métricas/clientes como se fossem reais — marque claramente como placeholder.
- Verificação antes de fechar Fase 1: `npm run build` passa, responsivo, preview Vercel. Ver BUILD-SOP §9.
