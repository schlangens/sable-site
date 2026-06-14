/**
 * Mobile Lighthouse proof generator.
 * Shells out to the Lighthouse CLI (avoids bundler/Lighthouse eval conflicts),
 * writes HTML + JSON reports, and screenshots the score gauges into
 * ./proof/lighthouse.
 *
 *   npm run lighthouse                 # against http://localhost:3000
 *   BASE_URL=https://… npm run lighthouse
 */
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const exec = promisify(execFile);
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const ROUTES = [
  ["/", "home"],
  ["/for/ai-engineers", "for-ai-engineers"],
] as const;

async function run(route: string, name: string) {
  const base = path.resolve("proof", "lighthouse", name);
  await exec(
    "npx",
    [
      "lighthouse",
      `${BASE}${route}`,
      "--quiet",
      "--output=json",
      "--output=html",
      `--output-path=${base}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--form-factor=mobile",
      "--screenEmulation.mobile",
      '--chrome-flags=--headless=new --no-sandbox',
    ],
    {
      env: { ...process.env, CHROME_PATH: chromium.executablePath() },
      maxBuffer: 1024 * 1024 * 64,
    },
  );

  const lhr = JSON.parse(await readFile(`${base}.report.json`, "utf8"));
  const scores: Record<string, number> = {};
  for (const c of Object.values(lhr.categories) as { title: string; score: number }[]) {
    scores[c.title] = Math.round((c.score ?? 0) * 100);
  }
  console.log(`  ${name}:`, scores);

  // Screenshot the score gauges from the HTML report.
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  await page.goto("file://" + `${base}.report.html`, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const gauges = page.locator(".lh-scores-container").first();
  await gauges
    .screenshot({ path: `${base}-scores.png` })
    .catch(() =>
      page.screenshot({
        path: `${base}-scores.png`,
        clip: { x: 0, y: 0, width: 1000, height: 420 },
      }),
    );
  await browser.close();
  return scores;
}

async function main() {
  await mkdir(path.join("proof", "lighthouse"), { recursive: true });
  console.log(`Lighthouse (mobile) against ${BASE}`);
  let failed = false;
  for (const [route, name] of ROUTES) {
    const scores = await run(route, name);
    if (Object.values(scores).some((s) => s < 90)) failed = true;
  }
  if (failed) {
    console.error("✗ a category scored below 90");
    process.exit(1);
  }
  console.log("✓ all categories ≥ 90");
}

main();
