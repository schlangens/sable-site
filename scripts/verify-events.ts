/**
 * PostHog event verification proof.
 * Drives the live site in a fresh (incognito-equivalent) browser context,
 * clicks tracked elements, captures the outgoing PostHog network calls as the
 * immediate signal, then confirms via the PostHog query API (with retries for
 * ingestion lag).
 *
 *   BASE_URL=https://… npm run verify-events
 *
 * Requires (server-only): POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID. Still
 * drives + reports the network signal if those are unset.
 */
import { chromium, type Request } from "playwright";
import { config } from "dotenv";

config({ path: ".env.local" });

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
const API_HOST = HOST.replace("//us.i.", "//us.").replace("//eu.i.", "//eu.");
const PROJECT = process.env.POSTHOG_PROJECT_ID;
const PERSONAL_KEY = process.env.POSTHOG_PERSONAL_API_KEY;

// The events this run exercises (page_section_action).
const EXPECTED = [
  "nav_primary_click",
  "footer_newsletter_submit",
  "pricing_plan_select",
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function drive(): Promise<Set<string>> {
  const captured = new Set<string>();
  const browser = await chromium.launch();
  const ctx = await browser.newContext(); // fresh = incognito-equivalent
  const page = await ctx.newPage();

  // Sniff outgoing PostHog capture calls and pull event names from the payload.
  page.on("request", (req: Request) => {
    if (!/i\.posthog\.com|\/e\/|\/i\/v0\/e|capture/.test(req.url())) return;
    if (!/posthog/.test(req.url())) return;
    try {
      const post = req.postData();
      if (post) {
        for (const m of post.matchAll(/"event":\s*"([a-z0-9_]+)"/g))
          captured.add(m[1]);
      }
    } catch {
      /* ignore */
    }
  });

  await page.goto(BASE, { waitUntil: "load", timeout: 60_000 });
  // PostHog loads on first interaction — scroll to trigger, then wait for init.
  await page.mouse.wheel(0, 400);
  await sleep(3000);

  // nav_primary_click
  await page.getByRole("link", { name: "Platform" }).first().click();
  await sleep(1200);
  await page.goBack();
  await sleep(1000);

  // footer_newsletter_submit
  await page.locator("#footer-email").scrollIntoViewIfNeeded();
  await page.locator("#footer-email").fill("proof@example.com");
  await page.getByRole("button", { name: /notify me/i }).click();
  await sleep(1000);

  // pricing_plan_select
  await page.goto(`${BASE}/pricing`, { waitUntil: "load" });
  await page.mouse.wheel(0, 300);
  await sleep(1500);
  await page.getByRole("link", { name: /start free trial/i }).first().click();
  await sleep(2500); // allow flush

  await browser.close();
  return captured;
}

async function queryArrived(): Promise<string[]> {
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const present: string[] = [];
  for (const event of EXPECTED) {
    const url = `${API_HOST}/api/projects/${PROJECT}/events/?event=${encodeURIComponent(
      event,
    )}&after=${encodeURIComponent(since)}&limit=1`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${PERSONAL_KEY}` },
    });
    if (!res.ok) throw new Error(`PostHog API ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as { results: unknown[] };
    if (data.results.length > 0) present.push(event);
  }
  return present;
}

async function main() {
  console.log(`Driving ${BASE} (incognito context)…`);
  const captured = await drive();

  // posthog-js batches and flushes on pagehide (beacon), so real-time sniffing
  // is unreliable — the query API is the source of truth.
  console.log(
    `\n(network sniff saw ${captured.size} capture call(s) — informational; events flush on page close)`,
  );

  if (!PERSONAL_KEY || !PROJECT) {
    console.log("\n⚠ No personal API key / project id — cannot confirm via API.");
    process.exit(1);
  }

  console.log("\nConfirming in PostHog query API (retrying for ingestion lag)…");
  let present: string[] = [];
  for (let i = 0; i < 8; i++) {
    present = await queryArrived();
    if (present.length === EXPECTED.length) break;
    await sleep(15_000);
  }
  for (const e of EXPECTED)
    console.log(`  ${present.includes(e) ? "✓" : "✗"} ${e}`);

  if (present.length === EXPECTED.length) {
    console.log("\n✓ all expected events confirmed in PostHog");
    process.exit(0);
  }
  console.error(
    `\n✗ missing: ${EXPECTED.filter((e) => !present.includes(e)).join(", ")}`,
  );
  process.exit(1);
}

main();
