# Delivery pipeline — every PR ships five proofs

This is the working ritual. No PR merges without all five. If you already work
this way, it's ~30 seconds per PR.

## The five proofs

1. **Vercel preview URL** — auto-created on push. Paste it in the PR description.
2. **Lighthouse 90+ (mobile)** — `npm run lighthouse` → report + screenshot in
   `proof/lighthouse/`. Attach the screenshot.
3. **375px screenshot** — `npm run shots` → `proof/shots/<route>-375.png`.
4. **90-second Loom** — walk the change on the preview URL. Script template below.
5. **PostHog Live Events** — `npm run verify-events` against the preview URL
   (incognito-equivalent context), then screenshot Live Events.

## Commands

```bash
npm run build           # must pass
npm run lint            # must pass
npm run shots           # 375/768/1280/1920 for every route -> proof/shots
BASE_URL=<preview> npm run lighthouse        # mobile Lighthouse -> proof/lighthouse
BASE_URL=<preview> npm run verify-events     # drive + assert PostHog events
```

All proof scripts accept `BASE_URL` so they run against a local server or any
preview/production URL.

## PR flow

1. Branch off `main`: `git switch -c <type>/<short-name>`.
2. Build the change. Keep commits small and message-clean.
3. `npm run build && npm run lint` green.
4. Push → open PR with `.github/pull_request_template.md` filled in.
5. Attach the five proofs. Merge when green.

## Loom script (90s)

1. (0–15s) "This PR adds **X**. Here's the preview URL."
2. (15–60s) Walk the change on desktop, then resize to 375 to show mobile.
3. (60–80s) Show the Lighthouse score and one tracked event firing in PostHog.
4. (80–90s) "Build + lint green, proofs attached. Ready for review."
