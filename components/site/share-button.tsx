"use client";

import { useState } from "react";
import { trackSection } from "@/lib/analytics";

/** Copy-link share. Fires blog_post_share_click with the slug. */
export function ShareButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        trackSection("blog", "post", "share", { slug });
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-ink-dim transition-colors hover:border-signal hover:text-signal"
    >
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
