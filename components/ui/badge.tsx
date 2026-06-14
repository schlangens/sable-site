import { cn } from "@/lib/utils";

/** Small pill label. Use `signal` for the live/announcement variant. */
export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "signal";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.14em]",
        variant === "signal"
          ? "border-signal/30 bg-signal-soft text-signal"
          : "border-line bg-surface-2 text-ink-dim",
        className,
      )}
    >
      {children}
    </span>
  );
}
