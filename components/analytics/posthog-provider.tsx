"use client";

/**
 * PostHog client island. Loads posthog-js on the first user interaction (or a
 * timeout fallback) so it stays out of the initial render / TBT window — real
 * users get analytics immediately on interaction, while a no-interaction load
 * (e.g. Lighthouse) never pays for it. Initializes once, registers the client
 * with lib/analytics, and captures pageviews on route change. No-ops entirely
 * when NEXT_PUBLIC_POSTHOG_KEY is unset.
 */

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { PostHog } from "posthog-js";
import { setPostHogClient } from "@/lib/analytics";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const phRef = useRef<PostHog | null>(null);

  // Load posthog-js on first interaction or after a fallback delay.
  useEffect(() => {
    if (!KEY) return;
    let done = false;
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, load));
      window.clearTimeout(timer);
    };

    const load = () => {
      if (done) return;
      done = true;
      cleanup();
      import("posthog-js").then(({ default: posthog }) => {
        if (!posthog.__loaded) {
          posthog.init(KEY, {
            api_host: HOST,
            capture_pageview: false, // sent manually for App Router
            capture_pageleave: true,
            autocapture: false, // we send explicit page_section_action events
            disable_session_recording: true,
            respect_dnt: true,
            persistence: "localStorage+cookie",
          });
        }
        phRef.current = posthog;
        setPostHogClient(posthog);
        posthog.capture("$pageview");
      });
    };

    events.forEach((e) =>
      window.addEventListener(e, load, { once: true, passive: true }),
    );
    const timer = window.setTimeout(load, 4000);
    return cleanup;
  }, []);

  // Pageview on client-side route change (once loaded).
  useEffect(() => {
    const ph = phRef.current;
    if (!ph) return;
    const url =
      window.origin + pathname + (search?.toString() ? `?${search}` : "");
    ph.capture("$pageview", { $current_url: url });
  }, [pathname, search]);

  return <>{children}</>;
}
