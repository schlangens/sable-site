# Sable — marketing site

Production marketing site for **Sable**, a (fictional) reliability platform for
AI agents. Built to demonstrate a real delivery workflow: custom Next.js, Sanity
CMS, PostHog analytics, deployed on Vercel, with every change shipped behind five
proofs.

> Sable is an invented brand used as a portfolio piece. Names, logos, and metrics
> are illustrative.

**Live:** https://sable-site.vercel.app · **Design system:** `app/globals.css` (Tailwind v4
tokens) · **Conventions:** [`AGENTS.md`](./AGENTS.md)

## Stack

- **Next.js 16** App Router — RSC by default, client islands for motion/interaction
- **Tailwind v4** with `@theme` design tokens (the token system the UI is bound to)
- **Motion** (`motion/react`) — spring animations, reduced-motion aware
- **Sanity** — blog + case studies (schemas, GROQ, image optimization, `/studio`)
- **PostHog** — `page_section_action` events ([`docs/EVENTS.md`](./docs/EVENTS.md))
- **Vercel** — production + per-PR preview deploys

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
```

Copy `.env.example` → `.env.local` to wire Sanity/PostHog (optional — the site
runs without them).

## Proof tooling

```bash
npm run build        # production build (Turbopack)
npm run lint
npm run shots        # 375/768/1280/1920 screenshots of every route -> proof/shots
npm run lighthouse   # mobile Lighthouse -> proof/lighthouse
npm run verify-events  # drive the site + assert PostHog events
```

All proof scripts accept `BASE_URL=<url>` to run against a preview/production
deploy. The PR ritual is documented in [`docs/PIPELINE.md`](./docs/PIPELINE.md).

## Structure

```
app/         routes (RSC)            components/sections/  composable sections (unit of reuse)
content/     typed copy              components/ui/         token-bound primitives
lib/         utils, site, analytics  sanity/               schemas + queries
scripts/     proof automation        docs/                 events + pipeline specs
```

Adding a page = compose existing sections + a copy object. See `AGENTS.md`.
