import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Compact hero for interior pages. CSS-only entrance so the LCP heading paints
 *  immediately (no JS gating). */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_30%_0%,black,transparent)]" />
      <Container className="py-20 lg:py-28">
        <div className="animate-reveal">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-extrabold leading-[var(--text-h1--line-height)] tracking-[-0.03em] text-ink">
          {title}
        </h1>
        {lead && (
          <p
            className="animate-reveal mt-6 max-w-2xl text-lead text-ink-dim"
            style={{ animationDelay: "0.12s" }}
          >
            {lead}
          </p>
        )}
        {children && (
          <div
            className="animate-reveal mt-9 flex flex-wrap gap-3"
            style={{ animationDelay: "0.18s" }}
          >
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
