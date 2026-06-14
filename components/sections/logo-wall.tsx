import { Container } from "@/components/ui/container";
import { logos } from "@/content/marketing";

/** Trust strip. Fictional wordmarks rendered as text — no external logo assets. */
export function LogoWall() {
  return (
    <section className="border-y border-line py-10">
      <Container>
        <p className="eyebrow text-center">
          Trusted by teams shipping agents at scale
        </p>
        <div className="mt-7 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((name) => (
            <span
              key={name}
              className="text-center font-display text-lg font-bold tracking-tight text-ink-faint transition-colors hover:text-ink-dim"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
