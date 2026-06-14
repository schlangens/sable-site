"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { tiers } from "@/content/marketing";
import { trackSection } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Pricing tiers. Each plan CTA fires pricing_plan_select with the plan name. */
export function PricingTable() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {tiers.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 20,
            delay: i * 0.08,
          }}
          className={cn(
            "card relative flex flex-col p-7",
            t.featured && "border-signal/40 bg-surface-2",
          )}
        >
          {t.featured && (
            <span className="absolute -top-3 left-7 rounded-full bg-signal px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-signal-ink">
              Most popular
            </span>
          )}
          <h3 className="font-display text-xl font-bold">{t.name}</h3>
          <p className="mt-1 text-sm text-ink-dim">{t.blurb}</p>
          <div className="mt-6 flex items-end gap-1">
            <span className="font-display text-4xl font-extrabold tracking-tight">
              {t.price}
            </span>
            {t.cadence && (
              <span className="mb-1 text-sm text-ink-faint">{t.cadence}</span>
            )}
          </div>

          <Button
            variant={t.featured ? "signal" : "outline"}
            className="mt-6 w-full"
            href="/pricing"
            onClick={() =>
              trackSection("pricing", "plan", "select", { plan: t.name })
            }
          >
            {t.cta}
          </Button>

          <ul className="mt-7 space-y-3 border-t border-line pt-6">
            {t.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-ink-dim">
                <span
                  aria-hidden
                  className="mt-0.5 text-signal"
                >
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
