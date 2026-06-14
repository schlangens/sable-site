import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { FeatureRows, type FeatureRow } from "@/components/sections/feature-rows";
import { MetricsBand } from "@/components/sections/metrics-band";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { EvalPanel } from "@/components/sections/eval-panel";
import { TraceWaterfall } from "@/components/sections/trace-waterfall";
import { GuardrailCard } from "@/components/sections/guardrail-card";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Evals, tracing, and guardrails on one data model. The full reliability loop for production AI agents.",
};

const rows: FeatureRow[] = [
  {
    eyebrow: "Evals",
    title: "Regression suites for every prompt change.",
    desc: "Replay versioned suites against any prompt, model, or tool change. Gate merges on pass rate — not on how the demo felt.",
    points: [
      "Deterministic asserts + LLM-as-judge graders",
      "Score diffs across prompt versions",
      "Fails the CI check below your threshold",
    ],
    visual: <EvalPanel />,
  },
  {
    eyebrow: "Tracing",
    title: "Every tool call, token, and millisecond.",
    desc: "Distributed traces for multi-step agents. Drill into any span to see inputs, outputs, cost, and latency — then replay it locally.",
    points: [
      "Span-level cost + token attribution",
      "Replay production runs on your machine",
      "OpenTelemetry-compatible export",
    ],
    visual: <TraceWaterfall />,
  },
  {
    eyebrow: "Guardrails",
    title: "Block bad outputs before they ship.",
    desc: "Runtime policies catch PII, prompt injection, and off-policy answers inline — before the response ever reaches a user.",
    points: [
      "PII + secret redaction inline",
      "Injection + jailbreak detection",
      "Policy as code, versioned per environment",
    ],
    visual: <GuardrailCard />,
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="The platform"
        title="The whole reliability loop, on one data model."
        lead="Evals, tracing, and guardrails share the same spans — so a failing eval links straight to the trace that caused it, and a guardrail block becomes your next test case."
      >
        <Button href="/pricing" size="lg" arrow track={["platform", "hero", "cta"]}>
          Start free
        </Button>
        <Button
          href="/customers"
          size="lg"
          variant="outline"
          track={["platform", "hero", "secondary"]}
        >
          See it in production
        </Button>
      </PageHero>

      <FeatureRows rows={rows} />
      <MetricsBand />
      <FAQ page="platform" />
      <CTA page="platform" />
    </>
  );
}
