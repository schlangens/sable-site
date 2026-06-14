import { cn } from "@/lib/utils";

const SPANS = [
  { label: "agent.run", start: 0, width: 100, tone: "ink" },
  { label: "plan.llm_call", start: 4, width: 28, tone: "signal" },
  { label: "tool.search_kb", start: 33, width: 22, tone: "ember" },
  { label: "tool.fetch_order", start: 40, width: 14, tone: "ember" },
  { label: "synthesize.llm_call", start: 58, width: 34, tone: "signal" },
  { label: "guardrail.pii_scan", start: 92, width: 7, tone: "pass" },
] as const;

const toneClass: Record<string, string> = {
  ink: "bg-ink/25",
  signal: "bg-signal/70",
  ember: "bg-ember/70",
  pass: "bg-pass/70",
};

/** Static span-timeline mock for the tracing feature. */
export function TraceWaterfall({ className }: { className?: string }) {
  return (
    <div className={cn("card overflow-hidden p-0", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-ink-dim">
        <span>trace · run #4812</span>
        <span className="text-ink-faint">1.42s · 3,184 tok</span>
      </div>
      <div className="space-y-2.5 p-4">
        {SPANS.map((s) => (
          <div key={s.label} className="grid grid-cols-[9rem_1fr] items-center gap-3">
            <span className="truncate font-mono text-[0.72rem] text-ink-dim">
              {s.label}
            </span>
            <div className="relative h-5 rounded bg-surface-3/60">
              <div
                className={cn("absolute inset-y-0 rounded", toneClass[s.tone])}
                style={{ left: `${s.start}%`, width: `${s.width}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
