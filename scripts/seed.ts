/**
 * Seed Sanity with demo blog posts + case studies. Idempotent (createOrReplace
 * on deterministic _ids). Run once after wiring a project:
 *
 *   npx tsx scripts/seed.ts
 *
 * Requires SANITY_API_TOKEN + NEXT_PUBLIC_SANITY_* in .env.local.
 */
import { createClient } from "@sanity/client";
import { config } from "dotenv";

config({ path: ".env.local" });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-01",
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
});

let k = 0;
const key = () => `k${k++}`;
const span = (text: string, marks: string[] = []) => ({
  _type: "span",
  _key: key(),
  text,
  marks,
});
const block = (style: string, children: ReturnType<typeof span>[]) => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children,
});
const p = (text: string) => block("normal", [span(text)]);
const h2 = (text: string) => block("h2", [span(text)]);
const quote = (text: string) => block("blockquote", [span(text)]);

const authors = [
  { _id: "author-priya", _type: "author", name: "Priya Nadkarni", role: "Head of AI Platform" },
  { _id: "author-marco", _type: "author", name: "Marco Reyes", role: "Staff AI Engineer" },
  { _id: "author-dana", _type: "author", name: "Dana Whitfield", role: "Director, Platform Eng" },
];

const categories = [
  { _id: "cat-evals", _type: "category", title: "Evals" },
  { _id: "cat-tracing", _type: "category", title: "Tracing" },
  { _id: "cat-guardrails", _type: "category", title: "Guardrails" },
];

const posts = [
  {
    _id: "post-eval-driven",
    _type: "post",
    title: "Eval-driven development for AI agents",
    slug: { _type: "slug", current: "eval-driven-development" },
    excerpt:
      "Stop shipping prompts on vibes. Write the test first, then the prompt, and watch pass rate move with every edit.",
    publishedAt: "2026-05-12T09:00:00Z",
    category: { _type: "reference", _ref: "cat-evals" },
    author: { _type: "reference", _ref: "author-marco" },
    body: [
      p("The fastest teams shipping AI agents have one thing in common: they stopped arguing about whether a prompt is 'better' and started measuring it."),
      h2("Write the test first"),
      p("An eval case is just an input, an expectation, and a grader. Capture a real production trace, assert what a good answer looks like, and you have a regression test that survives the next model upgrade."),
      h2("Gate the merge"),
      p("Once you have a suite, wire it into CI. A prompt change that drops pass rate below your threshold fails the check — the same way a failing unit test does. No green check, no merge."),
      quote("We merge when the number goes up. That's the whole review."),
      p("It sounds strict. In practice it's liberating: reviews become diffs of scores, not opinions, and the team ships faster because nobody is afraid of the next change."),
    ],
  },
  {
    _id: "post-trace-everything",
    _type: "post",
    title: "Trace everything: debugging multi-step agents",
    slug: { _type: "slug", current: "trace-everything" },
    excerpt:
      "When an agent misbehaves in production, log grepping won't save you. Span-level traces will.",
    publishedAt: "2026-05-28T09:00:00Z",
    category: { _type: "reference", _ref: "cat-tracing" },
    author: { _type: "reference", _ref: "author-priya" },
    body: [
      p("A modern agent run is a tree: a planning call, three tool calls, a synthesis call, a guardrail pass. When the output is wrong, the question is always which node failed."),
      h2("Spans, not logs"),
      p("Distributed tracing answers that in one view. Each span carries its inputs, outputs, token count, latency, and cost — so you can see exactly where the run went sideways."),
      h2("Replay locally"),
      p("The best part: pull any production trace into your editor and re-run it step by step against a new prompt. You reproduce the failure in seconds instead of guessing."),
    ],
  },
  {
    _id: "post-guardrails-prod",
    _type: "post",
    title: "Guardrails that don't slow you down",
    slug: { _type: "slug", current: "guardrails-in-production" },
    excerpt:
      "PII redaction, injection detection, and policy-as-code — running inline without adding a second of latency users notice.",
    publishedAt: "2026-06-08T09:00:00Z",
    category: { _type: "reference", _ref: "cat-guardrails" },
    author: { _type: "reference", _ref: "author-dana" },
    body: [
      p("Security teams ask one question about AI features: what stops a bad output from reaching a user? 'We prompt it nicely' is not an answer."),
      h2("Policy as code"),
      p("Guardrails are deterministic checks that run on every response: redact PII, detect prompt injection, block off-policy answers. They're versioned per environment and reviewed like any other code."),
      h2("Turn blocks into tests"),
      p("Every guardrail block is a signal. Promote it into your eval suite and the same failure can never ship again — the loop closes."),
    ],
  },
];

const caseStudies = [
  {
    _id: "cs-northwind",
    _type: "caseStudy",
    title: "How Northwind cut agent incidents by 63%",
    slug: { _type: "slug", current: "northwind" },
    customer: "Northwind",
    industry: "Fintech",
    summary:
      "Northwind's support agent was hallucinating refund policies. With Sable evals + guardrails they cut incidents by two-thirds in a quarter.",
    metric: "63%",
    metricLabel: "fewer incidents",
    results: [
      { _key: key(), value: "63%", label: "fewer prod incidents" },
      { _key: key(), value: "4×", label: "faster prompt iteration" },
      { _key: key(), value: "0", label: "PII leaks since launch" },
    ],
    publishedAt: "2026-05-20T09:00:00Z",
    body: [
      p("Northwind shipped a customer support agent that could issue refunds. It worked in the demo. In production, it occasionally invented policies that didn't exist."),
      h2("The fix"),
      p("They turned three months of support transcripts into an eval suite, gated every prompt change on pass rate, and added a guardrail that blocks any refund above policy limits."),
      quote("Sable is the first thing we wire into a new agent now — before we even write the prompt."),
      p("Incidents dropped 63% in the first quarter, and the team ships prompt changes daily with confidence."),
    ],
  },
  {
    _id: "cs-helio",
    _type: "caseStudy",
    title: "Helio ships prompt changes daily without fear",
    slug: { _type: "slug", current: "helio" },
    customer: "Helio",
    industry: "Developer tools",
    summary:
      "Helio's eng team replaced prompt-review arguments with score diffs, turning a weekly release into a daily one.",
    metric: "12×",
    metricLabel: "faster root-cause",
    results: [
      { _key: key(), value: "12×", label: "faster root-cause" },
      { _key: key(), value: "daily", label: "release cadence" },
      { _key: key(), value: "98%", label: "suite pass rate" },
    ],
    publishedAt: "2026-06-01T09:00:00Z",
    body: [
      p("Helio's AI coding assistant lives or dies on quality. Every prompt tweak risked regressing a behavior nobody remembered to check."),
      h2("Score diffs, not opinions"),
      p("With Sable, each PR shows the pass-rate delta and the exact cases that regressed. Reviews got shorter and releases got more frequent."),
      p("Root-cause time on the rare production miss dropped 12× thanks to span-level traces."),
    ],
  },
  {
    _id: "cs-riverstack",
    _type: "caseStudy",
    title: "Riverstack standardized six agent teams on one layer",
    slug: { _type: "slug", current: "riverstack" },
    customer: "Riverstack",
    industry: "Platform",
    summary:
      "Riverstack's platform team rolled Sable out to six product teams in a month — one policy layer, one audit trail.",
    metric: "6",
    metricLabel: "teams, one layer",
    results: [
      { _key: key(), value: "6", label: "agent teams onboarded" },
      { _key: key(), value: "1mo", label: "to full rollout" },
      { _key: key(), value: "100%", label: "policy coverage" },
    ],
    publishedAt: "2026-06-10T09:00:00Z",
    body: [
      p("Riverstack runs an internal AI platform. Six product teams were each building their own evals and logging — inconsistently."),
      h2("One layer, governed"),
      p("The platform team made Sable the standard: org-wide guardrail policies, per-team workspaces, and a single audit trail security could trust."),
      quote("One policy layer, one audit trail, zero net-new dashboards."),
    ],
  },
];

async function main() {
  const docs = [...authors, ...categories, ...posts, ...caseStudies];
  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc as never);
  await tx.commit();
  console.log(
    `✓ seeded ${authors.length} authors, ${categories.length} categories, ${posts.length} posts, ${caseStudies.length} case studies`,
  );
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
