import { cn } from "@/lib/utils";

/**
 * Reveal — section entrance animation. CSS scroll-driven (see `.reveal-scroll`
 * in globals.css): zero JavaScript, so it adds nothing to the bundle and never
 * leaves content hidden. Content is visible by default and animates in as it
 * scrolls into view where the browser supports scroll timelines.
 *
 * `delay`/`y` are accepted for call-site compatibility but the CSS timeline
 * drives the motion; pass them freely.
 *
 * For genuine spring interactions (drawers, accordions, the eval panel) use
 * Framer Motion directly in a client island.
 */
type Tag = "div" | "li" | "span" | "section";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
};

export function Reveal({ children, className, as = "div" }: Props) {
  const Comp = as;
  return <Comp className={cn("reveal-scroll", className)}>{children}</Comp>;
}

/** Group wrapper — children reveal independently as they enter the viewport. */
export function RevealGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return <div className={className}>{children}</div>;
}
