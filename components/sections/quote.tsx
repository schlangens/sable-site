import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";

type Props = {
  quote: string;
  name: string;
  role: string;
};

/** Single large pull-quote. Reused on home + ICP pages. */
export function Quote({ quote, name, role }: Props) {
  return (
    <Section divider>
      <Reveal className="mx-auto max-w-4xl text-center">
        <span aria-hidden className="font-display text-6xl text-signal/40">
          “
        </span>
        <blockquote className="-mt-6 text-balance font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl lg:text-[2.25rem]">
          {quote}
        </blockquote>
        <figcaption className="mt-8 font-mono text-sm text-ink-dim">
          <span className="text-ink">{name}</span> · {role}
        </figcaption>
      </Reveal>
    </Section>
  );
}
