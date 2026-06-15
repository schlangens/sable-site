/**
 * PostHog analytics — typed `page_section_action` event helper.
 *
 * Naming convention (matches the client's spec; swap segment values to adopt
 * theirs without touching call sites):
 *
 *     <page>_<section>_<action>      e.g.  home_hero_cta_click
 *
 * Every segment is lowercase snake. The builder below is the ONLY way events
 * are created, so names can't drift. Full registry: docs/EVENTS.md.
 *
 * The PostHog client is loaded lazily by the provider island and registered
 * here via `setPostHogClient`, so posthog-js never sits on the critical JS path.
 */

type CaptureFn = (event: string, props?: Record<string, unknown>) => void;
type Client = { capture: CaptureFn };

declare global {
  interface Window {
    __sablePostHog?: Client;
  }
}

let client: Client | null = null;

/**
 * Called by the PostHog provider once posthog-js has loaded + initialized.
 * Also stashed on `window` so `track()` works even if the client bundle splits
 * this module into more than one instance (the provider and the call sites can
 * land in different chunks).
 */
export function setPostHogClient(c: Client | null) {
  client = c;
  if (typeof window !== "undefined") window.__sablePostHog = c ?? undefined;
}

function getClient(): Client | null {
  if (client) return client;
  if (typeof window !== "undefined") return window.__sablePostHog ?? null;
  return null;
}

export type EventName = `${string}_${string}_${string}`;

const SEGMENT = /^[a-z0-9]+$/;

/** Build a canonical event name; throws in dev if a segment is malformed. */
export function sectionEvent(
  page: string,
  section: string,
  action: string,
): EventName {
  if (process.env.NODE_ENV !== "production") {
    for (const [k, v] of Object.entries({ page, section, action })) {
      if (!SEGMENT.test(v)) {
        throw new Error(
          `[analytics] "${v}" (${k}) must be lowercase alphanumeric — got "${v}"`,
        );
      }
    }
  }
  return `${page}_${section}_${action}` as EventName;
}

/** Safe capture — no-ops cleanly until the PostHog client is registered. */
export function track(name: EventName, props?: Record<string, unknown>) {
  getClient()?.capture(name, props);
}

/** Convenience: build + capture in one call. */
export function trackSection(
  page: string,
  section: string,
  action: string,
  props?: Record<string, unknown>,
) {
  track(sectionEvent(page, section, action), props);
}
