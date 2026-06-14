import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { pillars } from "@/content/marketing";
import { cn } from "@/lib/utils";

/** The three product pillars. Asymmetric: first card spans wide on desktop. */
export function Pillars() {
  return (
    <Section divider>
      <div className="max-w-2xl">
        <Eyebrow>The platform</Eyebrow>
        <h2 className="mt-4 text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--line-height)]">
          One layer for the whole reliability loop.
        </h2>
        <p className="mt-4 text-lead text-ink-dim">
          Evals, tracing, and guardrails share one data model — so a failing
          eval links straight to the trace that caused it.
        </p>
      </div>

      <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal
            as="div"
            key={p.id}
            className={cn(
              "card group flex flex-col p-6 transition-colors hover:border-line-strong",
              i === 0 && "md:col-span-2 lg:col-span-1",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-signal">
                {p.tag}
              </span>
              <span className="font-mono text-xs text-ink-faint">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-h3 font-bold">{p.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">
              {p.desc}
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
              {p.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-ink-dim"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-signal"
                  />
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}
