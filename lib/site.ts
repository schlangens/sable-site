/**
 * Single source of truth for site-wide metadata + navigation.
 * Add a route here and it shows up in the nav + sitemap — no other edits.
 */

export const site = {
  name: "Sable",
  domain: "sable-site.vercel.app",
  url: "https://sable-site.vercel.app",
  tagline: "Reliability infrastructure for production AI agents",
  description:
    "Sable is the eval, tracing, and guardrail layer for teams shipping AI agents to production. Catch regressions before users do.",
} as const;

export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Platform", href: "/platform" },
  { label: "AI Engineers", href: "/for/ai-engineers" },
  { label: "Platform Teams", href: "/for/platform-teams" },
  { label: "Customers", href: "/customers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "/platform" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/blog" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For AI Engineers", href: "/for/ai-engineers" },
      { label: "For Platform Teams", href: "/for/platform-teams" },
      { label: "Customers", href: "/customers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Studio", href: "/studio" },
    ],
  },
];
