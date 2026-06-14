"use client";

/**
 * PostHog client island. Lazily imports posthog-js after mount (so it never
 * sits on the critical JS path), initializes once, registers the client with
 * lib/analytics, and captures pageviews on route change (App Router doesn't
 * fire them automatically). No-ops entirely when NEXT_PUBLIC_POSTHOG_KEY is
 * unset, so the site runs locally without analytics configured.
 */

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { setPostHogClient } from "@/lib/analytics";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const search = useSearchParams();

  // Lazily load + init posthog-js after mount, then capture a pageview on every
  // route change. One effect avoids an init/capture race + double pageviews.
  useEffect(() => {
    if (!KEY) return;
    let cancelled = false;
    import("posthog-js").then(({ default: posthog }) => {
      if (cancelled) return;
      if (!posthog.__loaded) {
        posthog.init(KEY, {
          api_host: HOST,
          capture_pageview: false, // sent manually for App Router
          capture_pageleave: true,
          respect_dnt: true,
          persistence: "localStorage+cookie",
        });
        setPostHogClient(posthog);
      }
      const url =
        window.origin + pathname + (search?.toString() ? `?${search}` : "");
      posthog.capture("$pageview", { $current_url: url });
    });
    return () => {
      cancelled = true;
    };
  }, [pathname, search]);

  return <>{children}</>;
}
