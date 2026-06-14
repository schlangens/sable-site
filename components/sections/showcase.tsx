import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { EvalPanel } from "./eval-panel";

/** Asymmetric product showcase — copy left, the live eval panel right. */
export function Showcase() {
  return (
    <Section divider>
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Regression suites</Eyebrow>
          <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--line-height)]">
            Every prompt change, scored before it ships.
          </h2>
          <p className="mt-5 text-lead text-ink-dim">
            Promote a new prompt and Sable replays your suite against it in
            seconds. See the exact cases that regressed, the latency delta, and
            the cost impact — then gate the merge on a threshold you set.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              ["Deterministic + judge graders", "Mix exact asserts with LLM-as-judge for fuzzy criteria."],
              ["CI native", "Fails the PR check when pass rate drops below your bar."],
              ["From real traffic", "Turn any production trace into a regression case in one click."],
            ].map(([t, d]) => (
              <li key={t} className="border-l border-line-strong pl-4">
                <p className="font-medium text-ink">{t}</p>
                <p className="mt-0.5 text-sm text-ink-dim">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button
              href="/platform"
              variant="outline"
              arrow
              track={["home", "showcase", "cta"]}
            >
              Explore evals
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={28}>
          <EvalPanel />
        </Reveal>
      </div>
    </Section>
  );
}
