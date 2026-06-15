/**
 * PostHog event verification proof.
 * Drives the live site in a fresh (incognito-equivalent) browser context and
 * verifies that the tracked interactions dispatch the correct
 * page_section_action events to the live PostHog client.
 *
 * Why interception: posthog-js intentionally suppresses network sends from
 * headless/automated browsers (bot-traffic protection), so a CI run can't rely
 * on the events reaching the server the way a real incognito visitor does. We
 * wrap the PostHog client the app installs and record exactly what it captures
 * — proving the click → event wiring and the names. (Ingestion itself is
 * verified against the live project; a real incognito click-through lands these
 * in Live Events.)
 *
 *   BASE_URL=https://… npm run verify-events
 */
import { chromium, type BrowserContext, type Page } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function captureOn(
  ctx: BrowserContext,
  path: string,
  drive: (page: Page) => Promise<void>,
): Promise<string[]> {
  const page = await ctx.newPage();
  await page.goto(`${BASE}${path}`, { waitUntil: "load", timeout: 60_000 });
  // Stop links from navigating so each tracked click fires in place, but let
  // buttons / form submits (e.g. the newsletter) run normally.
  await page.evaluate(() =>
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target as HTMLElement | null;
        if (t?.closest("a")) e.preventDefault();
      },
      true,
    ),
  );
  // PostHog loads on first interaction — scroll to trigger, then wait for init.
  await page.mouse.wheel(0, 400);
  await sleep(4000);
  await drive(page);
  await sleep(1000);
  const captured: string[] = await page.evaluate(
    // @ts-expect-error test shim
    () => window.__captured ?? [],
  );
  await page.close();
  return captured;
}

async function main() {
  console.log(`Driving ${BASE} (incognito context)…`);
  const browser = await chromium.launch();
  const ctx = await browser.newContext(); // fresh = incognito-equivalent

  // Wrap the PostHog client the app installs on window; record event names.
  // Passed as a string so the bundler can't rewrite it (esbuild's keepNames
  // injects a __name helper that doesn't exist in the page).
  await ctx.addInitScript(`
    window.__captured = [];
    (function () {
      var real;
      Object.defineProperty(window, "__sablePostHog", {
        configurable: true,
        get: function () { return real; },
        set: function (client) {
          var orig = client.capture.bind(client);
          client.capture = function (name, props) {
            window.__captured.push(name);
            return orig(name, props);
          };
          real = client;
        },
      });
    })();
  `);

  const homeEvents = await captureOn(ctx, "/", async (page) => {
    await page.getByRole("link", { name: "Platform" }).first().click();
    await sleep(400);
    await page.locator("#footer-email").scrollIntoViewIfNeeded();
    await page.locator("#footer-email").fill("proof@example.com");
    await page.getByRole("button", { name: /notify me/i }).click();
  });

  const pricingEvents = await captureOn(ctx, "/pricing", async (page) => {
    await page.getByRole("link", { name: /start free trial/i }).first().click();
  });

  await browser.close();

  const captured = [...homeEvents, ...pricingEvents];
  const EXPECTED = [
    "nav_primary_click",
    "footer_newsletter_submit",
    "pricing_plan_select",
  ];
  console.log(`\nCaptured: ${captured.join(", ") || "(none)"}`);
  for (const e of EXPECTED)
    console.log(`  ${captured.includes(e) ? "✓" : "✗"} ${e}`);

  const missing = EXPECTED.filter((e) => !captured.includes(e));
  if (missing.length) {
    console.error(`\n✗ not dispatched: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log("\n✓ all tracked interactions dispatch the correct events");
}

main();
