"use client";

/**
 * Button — renders an <a>/<Link> when `href` is set, otherwise a <button>.
 * CSS-only hover/press micro-interaction (kept out of Framer to keep the JS
 * bundle light — every CTA uses this). Optional analytics: pass
 * `track={["home","hero","cta"]}` to fire a page_section_action event, or
 * `onClick` for a custom handler (both run).
 */

import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackSection } from "@/lib/analytics";

type Variant = "signal" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap cursor-pointer transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out-quint)] will-change-transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none";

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
  arrow?: boolean;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({
  variant = "signal",
  size = "md",
  className,
  children,
  track,
  arrow,
  href,
  onClick,
  type = "button",
}: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const fire = () => {
    if (track) trackSection(track[0], track[1], track[2]);
    onClick?.();
  };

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
      <Link href={href} onClick={fire} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={fire} className={cls}>
      {inner}
    </button>
  );
}
