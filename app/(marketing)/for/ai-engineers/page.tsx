import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitGrid } from "@/components/sections/benefit-grid";
import { Showcase } from "@/components/sections/showcase";
import { Quote } from "@/components/sections/quote";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For AI Engineers",
  description:
    "Ship prompt and model changes with confidence. Eval suites, trace replay, and CI gating built for the people writing the agents.",
};

export default function AiEngineersPage() {
  return (
    <>
      <PageHero
        eyebrow="For AI Engineers"
        title="Change the prompt. Keep the receipts."
        lead="You're iterating on prompts, tools, and models every day. Sable turns 'I think this is better' into a number you can defend — and a CI check that stops the regression you didn't see."
      >
        <Button href="/pricing" size="lg" arrow track={["aiengineers", "hero", "cta"]}>
          Start free
        </Button>
        <Button
          href="/platform"
          size="lg"
          variant="outline"
          track={["aiengineers", "hero", "secondary"]}
        >
          Explore the platform
        </Button>
      </PageHero>

      <BenefitGrid
        eyebrow="Built for the inner loop"
        title="The feedback loop you wish your agent had."
        lead="Everything is one SDK call and one dashboard. No data team required."
        benefits={[
          {
            title: "Eval-driven prompts",
            desc: "Write the test, then the prompt. Watch pass rate move with every edit instead of guessing.",
          },
          {
            title: "Replay real failures",
            desc: "Pull a failing production trace into your editor and re-run it locally, step by step.",
          },
          {
            title: "CI that understands agents",
            desc: "Block the PR when pass rate drops or p95 latency spikes. Green check, ship it.",
          },
          {
            title: "Model bake-offs",
            desc: "Run the same suite across models and providers. Compare cost, latency, and quality side by side.",
          },
          {
            title: "Judge, versioned",
            desc: "Version LLM-as-judge graders alongside prompts so scores stay comparable across runs.",
          },
          {
            title: "One SDK",
            desc: "Drop-in instrumentation for the frameworks you already use. No rewrite, no lock-in.",
          },
        ]}
      />

      <Showcase />

      <Quote
        quote="Sable turned our prompt reviews from arguments into diffs. We merge when the number goes up. That's it."
        name="Marco Reyes"
        role="Staff AI Engineer, Helio"
      />

      <CTA
        page="aiengineers"
        title="Stop guessing whether the new prompt is better."
        subtitle="Wire Sable into your agent in an afternoon. Run your first suite, gate your next deploy."
      />
    </>
  );
}
