import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type Props = {
  page: string;
  title?: string;
  subtitle?: string;
};

/** Closing call-to-action. `page` namespaces the analytics events. */
export function CTA({
  page,
  title = "Stop shipping agents on hope.",
  subtitle = "Start free in minutes. Instrument your first agent, run a suite, and gate your next deploy today.",
}: Props) {
  return (
    <Section>
      <Reveal className="card glow-signal relative overflow-hidden px-6 py-16 text-center sm:px-12 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.25] [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-[length:var(--text-h1)] font-extrabold leading-[var(--text-h1--line-height)] tracking-tight text-glow">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lead text-ink-dim">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/pricing" size="lg" arrow track={[page, "cta", "primary"]}>
              Start free
            </Button>
            <Button
              href="/customers"
              size="lg"
              variant="outline"
              track={[page, "cta", "secondary"]}
            >
              Read customer stories
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
