# Analytics event spec — `page_section_action`

Every product event follows one convention so the data stays queryable as the
site grows:

```
<page>_<section>_<action>
```

- **page** — the route context: `home`, `platform`, `pricing`, `aiengineers`,
  `platformteams`, `nav`, `footer`, `blog`, `customers`.
- **section** — the block within the page: `hero`, `cta`, `pricing`, `plan`,
  `faq`, `newsletter`, `primary`, `showcase`.
- **action** — the interaction: `click`, `select`, `submit`, `expand`,
  `secondary`, `primary`.

All segments are lowercase alphanumeric. The builder in `lib/analytics.ts`
(`sectionEvent` / `trackSection`) throws in development on a malformed segment,
so names cannot drift from this spec.

> Adopting the client's naming spec is a one-line change: swap the segment
> values passed at the call sites (or remap in `sectionEvent`). No component
> rewrites.

## Registry

| Event | Fires when | Props |
|---|---|---|
| `nav_primary_click` | Top-nav link clicked | — |
| `nav_cta_click` | Top-nav "Start free" clicked | — |
| `nav_mobilecta_click` | Mobile drawer CTA clicked | — |
| `home_hero_cta_click` | Homepage hero primary CTA | — |
| `home_hero_secondary_click` | Homepage hero secondary CTA | — |
| `home_showcase_cta_click` | "Explore evals" in showcase | — |
| `home_cta_primary_click` | Closing CTA primary | — |
| `home_cta_secondary_click` | Closing CTA secondary | — |
| `platform_hero_cta_click` | Platform hero CTA | — |
| `platform_faq_expand` | Platform FAQ item opened | — |
| `aiengineers_hero_cta_click` | ICP page hero CTA | — |
| `platformteams_hero_cta_click` | ICP page hero CTA | — |
| `pricing_plan_select` | A pricing plan CTA clicked | `plan` |
| `pricing_faq_expand` | Pricing FAQ item opened | — |
| `pricing_cta_primary_click` | Pricing closing CTA | — |
| `footer_newsletter_submit` | Footer email submitted | — |
| `blog_post_share_click` | Share on a blog post | `slug` |

Pageviews are captured automatically on route change by the PostHog provider
(`components/analytics/posthog-provider.tsx`) as `$pageview`.

## Verifying

`npm run verify-events` drives the live site in a fresh (incognito-equivalent)
browser context, clicks the tracked elements, and asserts the events arrived in
PostHog via the query API. See `docs/PIPELINE.md`.
