import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { workflow } from "@/content/marketing";

/** Three-step "how it works" rail with a connecting hairline. */
export function Workflow() {
  return (
    <Section divider>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--line-height)]">
            From first trace to guarded deploy.
          </h2>
        </div>
        <p className="max-w-sm text-sm text-ink-dim">
          One SDK, one dashboard, the whole reliability loop. Most teams are
          gating their first deploy within a day.
        </p>
      </div>

      <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
        {workflow.map((s) => (
          <Reveal
            as="div"
            key={s.n}
            className="group relative bg-surface p-7 transition-colors hover:bg-surface-2"
          >
            <span className="font-mono text-sm text-signal">{s.n}</span>
            <h3 className="mt-4 text-h3 font-bold">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">
              {s.desc}
            </p>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}
