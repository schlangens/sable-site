import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type FeatureRow = {
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  visual: React.ReactNode;
};

/** Alternating text/visual rows. The unit for deep product pages. */
export function FeatureRows({ rows }: { rows: FeatureRow[] }) {
  return (
    <Section divider>
      <div className="space-y-20 lg:space-y-32">
        {rows.map((row, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={row.title}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={cn(flip && "lg:order-2")}>
                <Eyebrow>{row.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--line-height)]">
                  {row.title}
                </h2>
                <p className="mt-4 text-lead text-ink-dim">{row.desc}</p>
                <ul className="mt-7 space-y-3">
                  {row.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-ink-dim"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-signal"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal
                delay={0.1}
                y={28}
                className={cn(flip && "lg:order-1")}
              >
                {row.visual}
              </Reveal>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
