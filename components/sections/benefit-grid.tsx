import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export type Benefit = { title: string; desc: string };

/** Generic benefit grid for ICP pages. */
export function BenefitGrid({
  eyebrow,
  title,
  lead,
  benefits,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  benefits: Benefit[];
}) {
  return (
    <Section divider>
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--line-height)]">
          {title}
        </h2>
        {lead && <p className="mt-4 text-lead text-ink-dim">{lead}</p>}
      </div>

      <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <Reveal as="div" key={b.title} className="bg-surface p-7">
            <div
              aria-hidden
              className="mb-5 h-px w-8 bg-signal shadow-[0_0_10px_var(--color-signal)]"
            />
            <h3 className="text-h3 font-bold">{b.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">{b.desc}</p>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}
