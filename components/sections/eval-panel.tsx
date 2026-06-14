"use client";

/**
 * The signature product visual: a live "eval run" panel. Cases stream to pass,
 * the sparkline grows, and the pass rate ticks. Motion is CSS (keyframes +
 * staggered delays) plus one tiny interval for the counter — no Framer, so it
 * never reaches the homepage's critical JS path. Reduced-motion users get the
 * settled final state.
 */

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CASES = [
  { name: "refund_policy.handles_partial", ms: 412 },
  { name: "tool_call.schema_valid", ms: 188 },
  { name: "no_pii_leak.redaction", ms: 240 },
  { name: "tone.stays_on_brand", ms: 367 },
  { name: "fallback.when_kb_empty", ms: 201 },
];

const SPARK = [12, 18, 14, 22, 19, 28, 24, 33, 30, 41, 38, 46];

export function EvalPanel({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [passed, setPassed] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let started = false;
    let id: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      io.disconnect();
      if (reduce) {
        setPassed(CASES.length);
        return;
      }
      let i = 0;
      id = setInterval(() => {
        i += 1;
        setPassed(i);
        if (i >= CASES.length) clearInterval(id);
      }, 420);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  const max = Math.max(...SPARK);

  return (
    <div
      ref={ref}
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
          {CASES.map((c, i) => {
            const state =
              i < passed ? "pass" : i === passed ? "running" : "queued";
            return (
              <li
                key={c.name}
                className="flex items-center justify-between gap-3 font-mono text-[0.78rem]"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <StateDot state={state} />
                  <span className="truncate text-ink-dim">{c.name}</span>
                </span>
                <span
                  className={cn(
                    "tabular-nums transition-opacity duration-300",
                    state === "pass"
                      ? "text-pass opacity-100"
                      : "text-ink-faint opacity-40",
                  )}
                >
                  {state === "pass" ? `${c.ms}ms` : "—"}
                </span>
              </li>
            );
          })}
        </ul>

        {/* metrics + sparkline */}
        <div className="flex flex-col justify-between gap-4 bg-surface p-4">
          <div>
            <div className="eyebrow !text-[0.65rem]">pass rate</div>
            <div className="mt-1 font-display text-3xl font-bold tabular-nums text-ink">
              {Math.round((passed / CASES.length) * 100)}
              <span className="text-ink-faint">%</span>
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
                    "--spark-delay": `${0.2 + i * 0.05}s`,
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

function StateDot({ state }: { state: "pass" | "running" | "queued" }) {
  if (state === "pass")
    return (
      <span className="grid size-4 place-items-center rounded-full bg-pass/15 text-[0.6rem] text-pass">
        ✓
      </span>
    );
  if (state === "running")
    return (
      <span className="size-4 animate-spin rounded-full border-2 border-signal/30 border-t-signal [animation-duration:0.8s]" />
    );
  return <span className="size-4 rounded-full border border-line-strong" />;
}
