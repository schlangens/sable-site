/**
 * Responsive screenshot proof generator.
 * Captures every route at 375 / 768 / 1280 / 1920 into ./proof/shots.
 *
 *   npm run shots                 # against http://localhost:3000
 *   BASE_URL=https://… npm run shots   # against a preview/prod URL
 */
import { chromium, type Browser } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const WIDTHS = [375, 768, 1280, 1920];
const ROUTES = [
  ["/", "home"],
  ["/platform", "platform"],
  ["/for/ai-engineers", "for-ai-engineers"],
  ["/for/platform-teams", "for-platform-teams"],
  ["/pricing", "pricing"],
  ["/blog", "blog"],
  ["/customers", "customers"],
] as const;

async function shoot(browser: Browser, route: string, name: string, width: number) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: width <= 375 ? 2 : 1,
    colorScheme: "dark",
    // Capture the settled, fully-visible state (also exercises the
    // reduced-motion path our Reveal island honors).
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}${route}`, { waitUntil: "load", timeout: 60_000 });
  await page.waitForLoadState("domcontentloaded");

  // Scroll the full page so every whileInView reveal fires, then return to top.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
  await page.waitForTimeout(600); // let springs settle

  const out = path.join("proof", "shots", `${name}-${width}.png`);
  await page.screenshot({ path: out, fullPage: true });
  await ctx.close();
  console.log(`  ✓ ${out}`);
}

async function main() {
  await mkdir(path.join("proof", "shots"), { recursive: true });
  const browser = await chromium.launch();
  console.log(`Capturing ${ROUTES.length} routes × ${WIDTHS.length} widths from ${BASE}`);
  for (const [route, name] of ROUTES) {
    for (const w of WIDTHS) {
      try {
        await shoot(browser, route, name, w);
      } catch (e) {
        console.warn(`  ✗ ${name}-${w}: ${(e as Error).message}`);
      }
    }
  }
  await browser.close();
}

main();
