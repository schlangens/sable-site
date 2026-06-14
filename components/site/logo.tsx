import Link from "next/link";
import { cn } from "@/lib/utils";

/** Sable wordmark + signal glyph. The glyph is a clipped eval "trace". */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Sable — home"
      className={cn(
        "group inline-flex items-center gap-2.5 text-ink",
        className,
      )}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <rect
          x="0.6"
          y="0.6"
          width="24.8"
          height="24.8"
          rx="7"
          stroke="var(--color-line-strong)"
        />
        <path
          d="M5 16.5 L9 16.5 L11.5 8.5 L14.5 18 L16.8 13 L21 13"
          stroke="var(--color-signal)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="font-display text-[1.15rem] font-bold tracking-[-0.03em]">
        Sable
      </span>
    </Link>
  );
}
