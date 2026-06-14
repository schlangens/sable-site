"use client";

import { useState } from "react";
import { trackSection } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Footer email capture. Fires footer_newsletter_submit; UI-only (no backend). */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!email) return;
        trackSection("footer", "newsletter", "submit");
        setDone(true);
        setEmail("");
      }}
    >
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-1 pl-4">
        <input
          id="footer-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-surface-3 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-signal hover:text-signal-ink"
        >
          {done ? "Subscribed" : "Notify me"}
        </button>
      </div>
      <p
        className={cn(
          "mt-2 text-xs text-pass transition-opacity",
          done ? "opacity-100" : "opacity-0",
        )}
        aria-live="polite"
      >
        Thanks — you&rsquo;re on the list.
      </p>
    </form>
  );
}
