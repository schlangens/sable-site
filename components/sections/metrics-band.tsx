import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { metrics } from "@/content/marketing";

/** Outcome stats band. */
export function MetricsBand() {
  return (
    <Section divider className="!py-16 lg:!py-20">
      <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
        {metrics.map((m) => (
          <Reveal as="div" key={m.label} className="bg-surface p-7">
            <div className="font-display text-4xl font-extrabold tracking-tight text-ink lg:text-5xl">
              {m.value}
            </div>
            <div className="mt-2 text-sm font-medium text-ink-dim">
              {m.label}
            </div>
            <div className="mt-1 font-mono text-xs text-ink-faint">{m.sub}</div>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}
