import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { PricingTable } from "@/components/sections/pricing-table";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free. Scale to production with usage-based traces, unlimited eval suites, and self-host on Enterprise.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Start free. Pay when you ship."
        lead="Every plan includes evals, tracing, and guardrails. You only scale spend as your trace volume grows — no per-seat tax for the whole team."
      />

      <Section className="!pt-12 lg:!pt-16">
        <PricingTable />
        <p className="mt-8 text-center font-mono text-xs text-ink-faint">
          All prices in USD. Annual billing saves 20%. Self-host available on
          Enterprise.
        </p>
      </Section>

      <FAQ page="pricing" />
      <CTA
        page="pricing"
        title="Try Sable free today."
        subtitle="No card required. Instrument your first agent and run a suite in minutes."
      />
    </>
  );
}
