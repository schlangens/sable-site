import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Button — renders an <a>/<Link> when `href` is set, otherwise a <button>.
 * No "use client": it's pure markup with a CSS-only hover/press interaction, so
 * it adds zero hydration cost on the many pages that use it. Analytics is
 * declarative: pass `track={["home","hero","cta"]}` (and optional `phProps`) and
 * the delegated listener in <TrackClicks> fires the page_section_action event.
 */

type Variant = "signal" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap cursor-pointer transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out-quint)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  signal:
    "bg-signal text-signal-ink hover:bg-[color-mix(in_oklab,var(--color-signal)_88%,white)]",
  outline:
    "border border-line-strong text-ink hover:border-signal hover:text-signal bg-surface/40",
  ghost: "text-ink-dim hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

type Props = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  track?: [page: string, section: string, action: string];
  /** extra event props, rendered as data-ph-<key> and read by <TrackClicks> */
  phProps?: Record<string, string>;
  arrow?: boolean;
  href?: string;
  type?: "button" | "submit";
};

export function Button({
  variant = "signal",
  size = "md",
  className,
  children,
  track,
  phProps,
  arrow,
  href,
  type = "button",
}: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);

  const data: Record<string, string> = {};
  if (track) data["data-ph"] = track.join("_");
  if (phProps)
    for (const [k, v] of Object.entries(phProps)) data[`data-ph-${k}`] = v;

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative z-10 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5"
        >
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls} {...data}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} {...data}>
      {inner}
    </button>
  );
}
