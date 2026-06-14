/**
 * Typed marketing copy. Sections render from these objects so copy edits never
 * touch component code — and a new page is "compose sections + a copy object".
 */

export const logos = [
  "Northwind",
  "Helio",
  "Cograph",
  "Riverstack",
  "Quanta",
  "Lumen AI",
] as const;

export type Pillar = {
  id: string;
  name: string;
  tag: string;
  desc: string;
  points: string[];
};

export const pillars: Pillar[] = [
  {
    id: "evals",
    name: "Evals",
    tag: "Catch regressions",
    desc: "Versioned test suites for prompts, tools, and full agent runs. Gate every deploy on pass rate, not vibes.",
    points: [
      "LLM-as-judge + deterministic asserts",
      "Diff scores across prompt versions",
      "Block merges below threshold in CI",
    ],
  },
  {
    id: "tracing",
    name: "Tracing",
    tag: "See every step",
    desc: "Distributed traces for multi-step agents. Inspect each tool call, token, and latency contribution down to the span.",
    points: [
      "Span-level token + cost attribution",
      "Replay any production run locally",
      "Root-cause failures in one view",
    ],
  },
  {
    id: "guardrails",
    name: "Guardrails",
    tag: "Block bad outputs",
    desc: "Runtime policies that catch PII, prompt injection, and off-policy answers before the response leaves your stack.",
    points: [
      "PII + secret redaction inline",
      "Injection + jailbreak detection",
      "Custom policy as code",
    ],
  },
];

export type Step = { n: string; title: string; desc: string };

export const workflow: Step[] = [
  {
    n: "01",
    title: "Instrument",
    desc: "Drop in one SDK call. Sable auto-captures traces from your agent framework — no rewrite.",
  },
  {
    n: "02",
    title: "Evaluate",
    desc: "Turn real production traces into eval cases. Run the suite on every prompt or model change.",
  },
  {
    n: "03",
    title: "Guard",
    desc: "Promote passing changes behind guardrails. Roll back instantly when a metric dips.",
  },
];

export const metrics = [
  { value: "63%", label: "fewer prod incidents", sub: "median, first 90 days" },
  { value: "12×", label: "faster root-cause", sub: "trace vs. log grep" },
  { value: "480ms", label: "p95 eval latency", sub: "cloud, us-east" },
  { value: "99.99%", label: "ingestion uptime", sub: "trailing 12 mo" },
];

export const faqs = [
  {
    q: "Does Sable work with my agent framework?",
    a: "Yes. The SDK auto-instruments the common frameworks and exposes OpenTelemetry hooks for anything custom. If it makes an LLM call, Sable can trace it.",
  },
  {
    q: "Can we self-host?",
    a: "Every paid plan can deploy Sable inside your own VPC. Traces and eval data never leave your perimeter.",
  },
  {
    q: "How are evals scored?",
    a: "Mix deterministic assertions with LLM-as-judge graders. You version graders alongside prompts so scores stay comparable across runs.",
  },
  {
    q: "What about PII?",
    a: "Guardrails redact PII and secrets inline before storage. Redaction policies are configurable per environment.",
  },
];

export type Tier = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const tiers: Tier[] = [
  {
    name: "Hobby",
    price: "$0",
    cadence: "/forever",
    blurb: "For prototypes and side projects.",
    features: [
      "10k traces / month",
      "1 eval suite",
      "Community support",
      "7-day retention",
    ],
    cta: "Start free",
  },
  {
    name: "Team",
    price: "$240",
    cadence: "/month",
    blurb: "For teams shipping agents to production.",
    features: [
      "2M traces / month",
      "Unlimited eval suites",
      "Guardrails + CI gating",
      "90-day retention",
      "Slack + email support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    blurb: "For regulated and high-scale deployments.",
    features: [
      "Self-host in your VPC",
      "SSO + audit logs",
      "Custom retention",
      "SOC 2 + DPA",
      "Dedicated solutions engineer",
    ],
    cta: "Talk to us",
  },
];
