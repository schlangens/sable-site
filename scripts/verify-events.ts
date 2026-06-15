/**
 * PostHog event verification proof.
 * Drives the live site in a fresh (incognito-equivalent) browser context,
 * clicks tracked elements, then asserts the events arrived via the PostHog
 * query API.
 *
 *   BASE_URL=https://… npm run verify-events
 *
 * Requires (server-only): POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID,
 * NEXT_PUBLIC_POSTHOG_HOST. Skips cleanly (exit 0) if unset.
 */
import { chromium } from "playwright";
import { config } from "dotenv";

config({ path: ".env.local" });

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
const API_HOST = HOST.replace("//us.i.", "//us.").replace("//eu.i.", "//eu.");
const PROJECT = process.env.POSTHOG_PROJECT_ID;
const PERSONAL_KEY = process.env.POSTHOG_PERSONAL_API_KEY;

// The events this run exercises.
const EXPECTED = [
  "home_hero_cta_click",
  "nav_primary_click",
  "footer_newsletter_submit",
];

async function drive() {
  const browser = await chromium.launch();
  // Fresh context = no cookies/storage, i.e. incognito-equivalent.
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  await page.goto(BASE, { waitUntil: "load", timeout: 60_000 });

  // PostHog loads on first interaction — scroll to trigger it, then wait for init.
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(3000);

  // nav_primary_click
  await page.getByRole("link", { name: "Platform" }).first().click();
  await page.waitForTimeout(800);
  await page.goBack();
  await page.waitForTimeout(800);

  // footer_newsletter_submit
  await page.locator("#footer-email").scrollIntoViewIfNeeded();
  await page.locator("#footer-email").fill("proof@example.com");
  await page.getByRole("button", { name: /notify me/i }).click();
  await page.waitForTimeout(800);

  // home_hero_cta_click (navigates away last)
  await page.locator("text=Ship AI agents").scrollIntoViewIfNeeded();
  await page.getByRole("link", { name: "Start free" }).first().click();
  await page.waitForTimeout(2500); // allow capture + network flush

  await browser.close();
}

async function assertArrived() {
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const missing: string[] = [];
  for (const event of EXPECTED) {
    const url = `${API_HOST}/api/projects/${PROJECT}/events/?event=${encodeURIComponent(
      event,
    )}&after=${encodeURIComponent(since)}&limit=1`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${PERSONAL_KEY}` },
    });
    if (!res.ok) {
      throw new Error(`PostHog API ${res.status}: ${await res.text()}`);
    }
    const data = (await res.json()) as { results: unknown[] };
    const ok = data.results.length > 0;
    console.log(`  ${ok ? "✓" : "✗"} ${event}`);
    if (!ok) missing.push(event);
  }
  return missing;
}

async function main() {
  console.log(`Driving ${BASE} (incognito context)…`);
  await drive();

  if (!PERSONAL_KEY || !PROJECT) {
    console.log(
      "\n⚠ POSTHOG_PERSONAL_API_KEY / POSTHOG_PROJECT_ID not set — clicks fired but skipping API assertion.",
    );
    return;
  }

  console.log("\nVerifying in PostHog (last 10 min)…");
  const missing = await assertArrived();
  if (missing.length) {
    console.error(`✗ missing events: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log("✓ all expected events arrived in PostHog");
}

main();
