"use client";

/**
 * One delegated click listener for the whole app. Reads `data-ph` (the
 * page_section_action event name) and any `data-ph-*` attributes (event props)
 * off the clicked element, then fires the PostHog event. Lets buttons/links
 * stay server-rendered with zero per-element hydration.
 */

import { useEffect } from "react";
import { track, type EventName } from "@/lib/analytics";

export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-ph]");
      if (!el) return;
      const name = el.dataset.ph;
      if (!name) return;

      const props: Record<string, string> = {};
      for (const [k, v] of Object.entries(el.dataset)) {
        if (k.startsWith("ph") && k !== "ph" && v !== undefined) {
          // data-ph-plan -> dataset.phPlan -> "plan"
          const key = k.slice(2).replace(/^[A-Z]/, (c) => c.toLowerCase());
          props[key] = v;
        }
      }
      track(name as EventName, Object.keys(props).length ? props : undefined);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
