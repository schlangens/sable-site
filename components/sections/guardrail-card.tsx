import { cn } from "@/lib/utils";

const CHECKS = [
  { label: "PII redaction", status: "pass", note: "2 emails masked" },
  { label: "Prompt injection", status: "pass", note: "no override detected" },
  { label: "Off-policy answer", status: "block", note: "refund > limit" },
  { label: "Toxicity", status: "pass", note: "0.02 score" },
] as const;

/** Static guardrail-policy mock. */
export function GuardrailCard({ className }: { className?: string }) {
  return (
    <div className={cn("card overflow-hidden p-0", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-ink-dim">
        <span>guardrails · response #91c4</span>
        <span className="text-fail">1 blocked</span>
      </div>
      <ul className="divide-y divide-line">
        {CHECKS.map((c) => (
          <li
            key={c.label}
            className="flex items-center justify-between gap-3 px-4 py-3"
          >
            <span className="flex items-center gap-3">
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full text-[0.65rem]",
                  c.status === "pass"
                    ? "bg-pass/15 text-pass"
                    : "bg-fail/15 text-fail",
                )}
              >
                {c.status === "pass" ? "✓" : "✕"}
              </span>
              <span className="text-sm text-ink">{c.label}</span>
            </span>
            <span className="font-mono text-[0.7rem] text-ink-faint">
              {c.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
