# CLAUDE.md — working in this repo

Conventions for extending the Sable marketing site. Read this before adding a
page, section, or event. The goal: a new page next month is a half-day of
composing existing pieces, not a rebuild.

## Stack

- **Next.js 16** App Router — Server Components by default, client islands only
  where there's interactivity or motion.
- **Tailwind v4** with `@theme` tokens in `app/globals.css`. **Never hardcode a
  hex value in a component** — add a token, then reference it (`bg-signal`,
  `text-ink-dim`, `border-line`).
- **Motion** (`motion/react`) lives in islands under `components/motion` and
  `components/sections/*` marked `"use client"`. Pages stay RSC.
- **Sanity** for blog + case studies (`sanity/`, embedded Studio at `/studio`).
- **PostHog** events via the typed helper in `lib/analytics.ts`.

## Directory map

```
app/                    routes (RSC). Route = compose <section>s + a copy object.
components/
  ui/                   token-bound primitives (Container, Section, Button, Eyebrow, Badge)
  sections/             composable page sections — THE unit of reuse
  motion/               Reveal / RevealGroup animation islands
  site/                 nav, footer, logo, atmosphere
  analytics/            PostHog provider island
content/                typed copy objects (marketing.ts). Copy edits live here.
lib/                    utils.ts (cn), site.ts (nav/meta), analytics.ts
sanity/                 schemaTypes, lib (client/queries/image)
scripts/                proof automation (shots, lighthouse, verify-events)
docs/                   EVENTS.md (analytics spec), PIPELINE.md (the PR ritual)
```

## How to add a page

1. Create `app/<route>/page.tsx` as a Server Component.
2. Export `metadata` (title + description) — the layout template adds `— Sable`.
3. Compose from `components/sections/*`. Reuse `PageHero`, `BenefitGrid`,
   `FeatureRows`, `CTA`, `FAQ`, `Quote` before writing anything new.
4. Put copy in `content/marketing.ts` (or a new `content/<page>.ts`), not inline.
5. Add the route to `primaryNav`/`footerNav` in `lib/site.ts` if it's linkable.
6. Wrap headlines/blocks in `<Reveal>` (or `<RevealGroup>` for staggered grids).

## How to add a section

One file in `components/sections/`. Build it from `ui/` primitives + tokens.
If it needs scroll-in motion, wrap content in `<Reveal>`. If it needs
interactivity (state, clicks), add `"use client"` and keep it small.

## Analytics — non-negotiable

Every tracked interaction uses `lib/analytics.ts`:

```ts
import { trackSection } from "@/lib/analytics";
trackSection("pricing", "plan", "select", { plan: "Team" }); // page_section_action
```

or the `track` prop on `<Button track={["home","hero","cta"]}>`. Names must be
`page_section_action`, lowercase. See `docs/EVENTS.md`. The builder throws in dev
on a malformed name, so they can't drift.

## Before every PR

Run the five-proof ritual in `docs/PIPELINE.md`:
`npm run build` · `npm run lint` · `npm run shots` · `npm run lighthouse` ·
`npm run verify-events`. Each PR description carries all five proofs.
