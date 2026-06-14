import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitGrid } from "@/components/sections/benefit-grid";
import { FeatureRows, type FeatureRow } from "@/components/sections/feature-rows";
import { MetricsBand } from "@/components/sections/metrics-band";
import { Quote } from "@/components/sections/quote";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { TraceWaterfall } from "@/components/sections/trace-waterfall";
import { GuardrailCard } from "@/components/sections/guardrail-card";

export const metadata: Metadata = {
  title: "For Platform Teams",
  description:
    "Give every AI team one reliability layer. Self-host, SSO, audit logs, and guardrails that satisfy security and compliance.",
};

const rows: FeatureRow[] = [
  {
    eyebrow: "Governance",
    title: "One layer every AI team plugs into.",
    desc: "Standardize evals, tracing, and guardrails across teams. Set org-wide policies once and let product teams ship inside the guardrails.",
    points: [
      "Org-wide guardrail policies as code",
      "Per-team workspaces + RBAC",
      "Audit logs for every config change",
    ],
    visual: <GuardrailCard />,
  },
  {
    eyebrow: "Operations",
    title: "Root-cause incidents in minutes, not days.",
    desc: "When an agent misbehaves in prod, jump straight from the alert to the exact span. No more grepping logs across five services.",
    points: [
      "Trace-linked alerting",
      "Cost + latency budgets per agent",
      "Instant rollback on metric regressions",
    ],
    visual: <TraceWaterfall />,
  },
];

export default function PlatformTeamsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Platform Teams"
        title="Reliability infrastructure your whole org can stand on."
        lead="You own the AI platform every product team builds on. Sable gives you one place to enforce policy, trace incidents, and prove the system is safe — self-hosted if you need it."
      >
        <Button href="/pricing" size="lg" arrow track={["platformteams", "hero", "cta"]}>
          Talk to us
        </Button>
        <Button
          href="/platform"
          size="lg"
          variant="outline"
          track={["platformteams", "hero", "secondary"]}
        >
          Explore the platform
        </Button>
      </PageHero>

      <BenefitGrid
        eyebrow="Built for scale + trust"
        title="Everything security asks for, already in the box."
        benefits={[
          {
            title: "Self-host in your VPC",
            desc: "Deploy Sable inside your perimeter. Traces and eval data never leave your cloud.",
          },
          {
            title: "SSO + SCIM",
            desc: "SAML/OIDC sign-in, automated provisioning, and role-based access out of the box.",
          },
          {
            title: "SOC 2 + DPA",
            desc: "SOC 2 Type II, configurable retention, and a DPA ready for your legal team.",
          },
          {
            title: "Cost controls",
            desc: "Per-team token and spend budgets with alerts before you blow the bill.",
          },
          {
            title: "OpenTelemetry",
            desc: "Pipe Sable spans into the observability stack you already run.",
          },
          {
            title: "99.99% ingestion",
            desc: "Backpressure-safe ingestion that won't drop spans when traffic spikes.",
          },
        ]}
      />

      <FeatureRows rows={rows} />
      <MetricsBand />

      <Quote
        quote="We rolled Sable out to six agent teams in a month. One policy layer, one audit trail, zero net-new dashboards."
        name="Dana Whitfield"
        role="Director of Platform Engineering, Riverstack"
      />

      <CTA
        page="platformteams"
        title="Give every team one reliability layer."
        subtitle="Self-host or cloud. SSO, audit logs, and guardrails ready on day one."
      />
    </>
  );
}
