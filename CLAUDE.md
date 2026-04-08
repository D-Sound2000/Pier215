# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at localhost:3000
npm run build      # Production build (run before finishing any task)
npm run lint       # ESLint check
```

## Architecture

Single-page restaurant website for Pier 215 (Japanese-Italian fusion, Las Vegas). Built with Next.js 14 App Router + TypeScript + Tailwind CSS v3 + shadcn/ui.

**Page assembly:** `app/page.tsx` imports all section components in order — Navbar, Hero, Philosophy, ChefSpotlight, SignatureDishes, GalleryRow, Ambiance, StatsBanner, Reservations, OrderOnline, Reviews, HoursLocation, Footer.

**Section components:** `components/sections/` — each section is a self-contained client component. Most use `useScrollReveal` from `hooks/useScrollReveal.ts` for fade-in-on-scroll (Intersection Observer, no external animation libraries).

**3D card:** `components/ui/3d-card.tsx` — custom CardContainer/CardBody/CardItem using React context + CSS transform. Must be used inside client components only. `CardBody` accepts an optional `style` prop for inline styles.

**Design tokens** (CSS variables in `app/globals.css`):
- `--pier-bg: #0a0a0b`, `--pier-surface: #111114`, `--pier-surface-elevated: #18181d`
- `--pier-gold: #c9a84c`, `--pier-gold-light: #e8c97a`, `--pier-gold-muted: #7a5f2a`
- `--pier-text-primary: #f0ede8`, `--pier-text-secondary: #9b9690`

**Fonts** (loaded in `app/layout.tsx` via `next/font/google`):
- `--font-playfair` → Playfair Display (headings)
- `--font-inter` → Inter (body/UI)
- `--font-cormorant` → Cormorant Garamond italic (accents, dish names)

**Images:** All from `i0.wp.com` (Pier 215's WordPress CDN). Configured in `next.config.mjs` remotePatterns. Always use `next/image`. Append `?resize=W,H&ssl=1` to control dimensions.

**Tailwind color tokens** (`border`, `ring`, `muted`, etc.) are defined as CSS variables in `globals.css` and mapped in `tailwind.config.ts`. Do not use `@import "shadcn/tailwind.css"` — we use Tailwind v3, not v4.
