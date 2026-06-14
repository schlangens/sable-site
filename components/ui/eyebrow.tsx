import { cn } from "@/lib/utils";

/** Mono uppercase kicker with a leading signal tick. */
export function Eyebrow({
  className,
  children,
  tick = true,
}: {
  className?: string;
  children: React.ReactNode;
  tick?: boolean;
}) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-2.5", className)}>
      {tick && (
        <span
          aria-hidden
          className="inline-block size-1.5 rounded-full bg-signal shadow-[0_0_12px_var(--color-signal)]"
        />
      )}
      {children}
    </span>
  );
}
