# Current status — website

## December 2 — ski shop sample, founding pilot, founder note, video end card (review branch)
- Homepage sample has a Charter boat / Ski shop switch (Mad River Valley, winter peak). Ski: $15,000 in October → −$6,100 November low; February → $8,900. Heading, help text, timing labels, "Why this result?" figures and the app handoff (`?sample=ski`) follow the selection. Charter values unchanged. `demo-engine.js` regenerated from the app with `scripts/sync-marketing-demo.mjs`.
- Founding pilot section: "Request a pilot call" opens a prefilled email (no backend; current feedback inbox until river-tide.com has mail records). No pricing claims.
- Why River Tide: "From the founder" note written only from owner-stated facts; **owner confirmation required before release.**
- Walkthrough videos end with "Try the sample" / "Watch again".
- Checks: 28 marketing browser tests (new `next-features.spec.ts`); paired app verification passed.

## December 2 — premium motion and polish (released in #22, owner-authorized)
- Owner asked for a premium feel. Homepage only, within the approved monochrome, two-size type and reduced-motion rules:
  - Chart lines draw in when the sample first scrolls into view; switching October/May or changing the amount morphs the dashed line and counts the headline to its new value (−$8,500 → $6,500). Markers and labels settle in once the line stops. The live result is marked `aria-busy` during the half-second tween, so screen readers announce only the final value.
  - Sections rise in as they enter the viewport; anything on screen at load shows immediately.
  - A frosted bar with the wordmark and "Open the app" appears once the opening screen scrolls away; it is `inert` and hidden from assistive tech while off screen.
  - Buttons lift slightly on hover and press in on click; money uses tabular numerals.
  - Walkthrough videos show a play cover ("Watch the walkthrough · 0:50 / 0:36"); native controls appear once playing.
- With reduced motion or no JavaScript, every element renders in its final state; no content depends on animation.
- Checks: 16 existing browser tests (reduced motion) plus new `motion.spec.ts` (motion on: exact final values, no stuck `aria-busy`, bar, reveal, play cover) — 20 passed. Axe caught a play-button label mismatch, fixed. Reviewed frames at 1440px and 390px.

## December 2 — one name for the app link (merged to main in #21)
- Owner chose "app" as the single name for every website link into the app. Header, sample, closing section, How it works and Why River Tide now all say "Open the app"; the closing section heading is "Plan with your own numbers". Destinations are unchanged.
- Homepage chart axis shows "$0" instead of "$0k"; in-chart low labels use full month names, matching the legend.
- Checks: Vercel build and 16 marketing browser tests passed (link names asserted by accessible name). Header verified at 320px, 390px and 1440px with no horizontal overflow. Paired app check recorded in the PR.
- Feedback address change to jackson@river-tide.com is pending: river-tide.com has no MX records yet. Merged to main by the owner (#21).

## December 2 — homepage video walkthrough (preview branch)
- Branch `beta/video-walkthrough` adds a silent, captioned walkthrough directly below the opening screen, plus a "Watch the walkthrough" link beside "Try the demo". Desktop shows a 50-second landscape cut; at 760px and below a 36-second vertical cut (1080×1920, also usable for TikTok) replaces it. Each cut has a caption list for readers who cannot watch it. Both are click to play, preload none.
- Recorded from the current app build (`rivertide-app` bf6f824, `/demo`) with sample data only: Overview ($52,400 cash, $500 estimated spending room), October vs. May purchase (−$8,500 vs. $6,500 March low), "Why this result?", and (landscape only) the first Plan step with fictional figures. Assets: `assets/river-tide-walkthrough.mp4` (0.9 MB) and `assets/river-tide-walkthrough-vertical.mp4` (2.3 MB), with posters. The vertical cut is recorded at 540×960 and upscaled.
- Checks: Vercel build and 16 marketing browser tests passed. Playback verified in Chromium at 1440px (landscape), 390px and 320px (vertical); no horizontal overflow. `scripts/test-story.mjs` and `scripts/test-marketing-polish.mjs` fail identically on `main` (stale selectors and a sample-above-fold assertion predating this branch); the video further lowers the interactive sample on the page, a deliberate trade-off.
- Preview only; no production release. Older `rivertide-product-demo` and `rivertide-signature-demo` assets show the retired "Rivertide" wordmark and remain unused.

## November 30 — wave and forecast homepage rebuild
- Homepage opens with the River Tide wordmark, slogan, tagline, and continuously drifting water. The editable forecast starts below the opening screen. Reduced motion uses a still image.
- The forecast marks the purchase month separately, uses a common scale across dates for the same amount, and labels a shared low once. Existing campaign handoff, invalid-input handling, and month-end table remain covered. Added a direct planning app link below the sample.
- Vercel build and 16 marketing browser tests passed. A separate 320px touch check verified the opening and forecast.
- Website review branch only. Production release and app checkout changes are separate.

## November 30 — Newsreader marketing typography
- Owner selected Newsreader as the standard across the public marketing pages, including the interactive homepage sample. This is a marketing exception to the earlier Public Sans body-type guidance. The marketing header now pairs Newsreader lettering with the original Signature R.
- Newsreader is self-hosted with its OFL license. The shared stylesheet remains byte-identical with the app. The marketing header wordmark uses the original Signature R artwork for its first letter.
- Vercel build and 16 marketing browser tests passed. Reviewed the sample at 1440px, 390px and 320px.

## November 29 — approved beta homepage
- Beta homepage uses one audience line, one purchase-impact headline, and the sample immediately below. Invalid-input messaging names the result still shown. Feedback is in the footer. How it works includes short examples for restaurants, landscaping crews, and retail shops.
- Homepage header centers the wordmark, keeps How it works in the header, moves Why River Tide to the footer, and uses a quieter outlined workspace link with a 48px target. Both actions share a row at 390px and 320px. The water image is brighter and wider, with a dark gradient behind the copy.
- The desktop hero uses 40px type as a homepage-only exception. Mobile stays at 32px. The water motion control remains keyboard-operable and follows reduced-motion preferences.
- Local Vercel build, 16 marketing browser tests and 40 paired browser tests passed. Reviewed Chromium at 1440px, 390px and 320px. Owner approved the brighter-water hybrid as the beta standard. This revision is local and awaits production release authorization.

## November 29 — River Tide display name
- Owner requested River Tide as the two-word customer-facing name. Updated visible wordmark, copy and metadata; kept URLs, storage keys, backup identifiers and Signature R favicon unchanged. Marketing share card regenerated.
- Local checks: 62 unit tests, 40 paired browser tests, 12 website tests, builds, type checks and shared assets pass. Included in beta-readiness review branch; not production.

## November 29 — beta-readiness development
- Purchase limits now match app: $1–$1,000,000 with two decimal places. Invalid input retains last valid chart and explicit stale-result notice.
- Added feedback entry link and configuration-gated, fixed-vocabulary event transport. Analytics remains off until account/host configuration is supplied.
- Local verification: 12 independent browser tests and 40 paired app/site tests pass; shared assets unchanged. No production release for this branch yet.
- Launch and integration details live in app docs/BETA-LAUNCH-KIT.md and docs/BETA-READINESS.md.

## November 28 — independent quality checks
- Added locked development-only Playwright/axe dependencies, independent CI and screenshot review artifacts. No sibling app checkout required.
- Fixed keyboard access to the expanded month-end table.
- Eight desktop/mobile browser tests pass locally, including axe scans of home, How it works, Why Rivertide, expanded explanation and invalid amount.
- Screenshot candidates are not approved baselines. Manual access/device checks remain open.
- App now uses approved owner journey for / and /demo; website demo links reach that route when app revision is released.
- Pending GitHub/Vercel verification belongs to this feature branch, not a production claim.

## November 25 workflow update (local, not published)
Code-first review loop documented in WORKFLOW.md. App verification now supports command planning, explicit browser deferral, bounded steps and machine-readable summaries. Generated browser artifacts are excluded from lint. App CI filter removed so new app browser flows are included after push.
Verification: runner help/plan/unknown-option behavior and lint passed; paired run passed lint (four existing warnings), 44 regressions, types and shared assets. Final Next build stalled in compilation and was interrupted; no full verification claim. Browser execution remains deferred locally due to macOS sandbox restriction. CI changes are not active remotely until committed/pushed. No production changes.

## Earlier baseline

Checked November 24, 2026. Refresh git/PR/deployment facts before releasing; this file is not a deployment monitor.

- Review branch: `chore/monochrome-workflow`.
- Fetched GitHub main: `233e1f8569663c8597f2cd55b1c49b960c2438bf`.
- Previous Phase 1 PR #4 is merged. Approved monochrome work was committed afterward and is being packaged with documentation/tooling for a new PR.
- Production commit not independently verified. No production merge/deployment authorized by this packaging task.

## Included work
Approved monochrome styling; concise AGENTS/CLAUDE entry points; shared product/design/acceptance contracts; task template; read-only project-status command. App includes a verification runner, Playwright desktop/mobile tests and a browser CI job. Marketing preview accepts an isolated PORT for paired tests.

## Verification
- November 24: lint passes with four existing warnings; 42 regressions, type checks, shared CSS/fonts/logos and Next production build pass.
- November 24 browser rerun blocked before assertions: macOS sandbox denies Chromium MachPortRendezvousServer registration. This is not a successful browser run.
- November 23: paired browser suite passed all four cases at 1440×900 and 390×844, including May timing, invalid input, reset and marketing layout/keyboard checks.
- New GitHub CI results and preview URLs belong to the delivery PR; verify their exact final commit before release.
- Real-phone, screen-reader and TikTok-browser checks remain unverified.

## Next actions
1. Review new paired PRs and current CI/previews; release only after explicit approval.
2. Complete remaining manual device/access checks.
3. Phase 2: website-to-demo continuity → optional guidance → personal inputs → feedback/analytics → outreach assets. Not implemented by this task.

Known cross-surface difference: app purchase range is $1–$1,000,000; marketing retains $0–$1 billion. Reconcile only in a separately scoped behavior change.
