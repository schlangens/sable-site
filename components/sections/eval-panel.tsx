import { cn } from "@/lib/utils";

/**
 * The signature product visual: a settled "eval run" panel. Server component,
 * zero JS — the sparkline animates purely in CSS (`.spark-bar`). Kept static so
 * it adds no hydration cost even when it sits in the hero / above the fold.
 */

const CASES = [
  { name: "refund_policy.handles_partial", ms: 412 },
  { name: "tool_call.schema_valid", ms: 188 },
  { name: "no_pii_leak.redaction", ms: 240 },
  { name: "tone.stays_on_brand", ms: 367 },
  { name: "fallback.when_kb_empty", ms: 201 },
];

const SPARK = [12, 18, 14, 22, 19, 28, 24, 33, 30, 41, 38, 46];

export function EvalPanel({ className }: { className?: string }) {
  const max = Math.max(...SPARK);

  return (
    <div
      className={cn(
        "card relative overflow-hidden p-0 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-dim">
          <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_var(--color-signal)]" />
          eval-run · support-agent@prod
        </div>
        <span className="font-mono text-[0.7rem] text-ink-faint">#4812</span>
      </div>

      <div className="grid gap-px bg-line sm:grid-cols-[1.5fr_1fr]">
        {/* cases */}
        <ul className="space-y-2 bg-surface p-4">
          {CASES.map((c) => (
            <li
              key={c.name}
              className="flex items-center justify-between gap-3 font-mono text-[0.78rem]"
            >
              <span className="flex items-center gap-2.5 truncate">
                <span className="grid size-4 place-items-center rounded-full bg-pass/15 text-[0.6rem] text-pass">
                  ✓
                </span>
                <span className="truncate text-ink-dim">{c.name}</span>
              </span>
              <span className="tabular-nums text-pass">{c.ms}ms</span>
            </li>
          ))}
        </ul>

        {/* metrics + sparkline */}
        <div className="flex flex-col justify-between gap-4 bg-surface p-4">
          <div>
            <div className="eyebrow !text-[0.65rem]">pass rate</div>
            <div className="mt-1 font-display text-3xl font-bold tabular-nums text-ink">
              100<span className="text-ink-faint">%</span>
            </div>
          </div>

          <div className="flex h-10 items-end gap-1">
            {SPARK.map((v, i) => (
              <span
                key={i}
                className="spark-bar flex-1 origin-bottom rounded-sm bg-signal/70"
                style={
                  {
                    height: `${(v / max) * 100}%`,
                    "--spark-delay": `${0.15 + i * 0.05}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[0.7rem] text-ink-faint">
            <span>p95 481ms</span>
            <span className="text-pass">▲ 2.1% wow</span>
          </div>
        </div>
      </div>
    </div>
  );
}
