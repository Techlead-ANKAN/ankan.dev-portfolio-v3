# 4D · Cinematic splash review

Owner authorized the splash after commit `986f8d7`. **Owner approved 4D on 23 Dec 2026.** The 4C form remains configured. Inbox delivery and Reply-To remain unconfirmed. All submission tests used mocks.

[Local review gallery](../artifacts/review/4d/index.html) · [Mobile recording](../artifacts/review/4d/motion/390x844.webm) · [Laptop recording](../artifacts/review/4d/motion/1440x900.webm) · [Monitor recording](../artifacts/review/4d/motion/2560x1440.webm)

## Review locally

1. Open a fresh tab and type [localhost:3000](http://localhost:3000/) in the address bar. Use a new independent tab for each first visit. Reload and navigate within one tab to check suppression. Duplicated tabs can inherit session storage from the opener. With reduced motion enabled or session storage blocked, the intro is skipped.
2. Try [About](http://localhost:3000/#about), [NexChat](http://localhost:3000/?project=nexchat#projects), [Contact](http://localhost:3000/#contact), [Cognizant](http://localhost:3000/experience/cognizant/), [Wild By Nature](http://localhost:3000/experience/wild-by-nature/) and [Inventory API](http://localhost:3000/projects/inventory-api/). Confirmed the corresponding ruler positions and URLs with no page errors or submissions. The configured Contact form can send real messages outside the automated tests.
3. If stopped, run `npm run dev` in the application root. For the static export use `npm run build`, then `npm run preview` at [127.0.0.1:4173](http://127.0.0.1:4173/). Stop the preview before running Playwright.

## Reference and implementation

Read the HTML and all React ZIP entries as data. The MP4 has 99 frames at 60fps, 1920×1080. Reviewed the [frame sequence](../artifacts/review/4d/frames.png). At 1920×1080 the [seven synchronized frame comparisons](../artifacts/review/4d/motion-comparison.png) show the stroke, masks, landing and fade. At 1150ms the settled ink covers the same 586×140 pixels, shifted 1px right and 4px down to center the visible bounds. All three reference hashes remained unchanged. No supplied scripts were executed. The HTML and ZIP contain the same Inter font subset. The existing local Inter 700 matches the a, n and k advances and ink heights, so the existing licensed font handles the wordmark.

Adapted the supplied React drawing geometry into server-rendered spans and CSS masks. The original cubic and smoothstep curves drive the stroke, letter reveal and dissolve. The dot uses sampled sine overshoot. The MP4 ends on paper. The implementation follows the HTML overlay by revealing the actual current route. There is no additional player, font, dependency, redirect or loader. The gallery videos are local evidence only.

| Time | Motion |
| --- | --- |
| 25–300ms | Diagonal grows from the lower tip |
| 130–430ms | Stroke slides by 32% of the assembled width |
| 320–946ms | Five masked letters rise at 64ms intervals |
| 840–1100ms | Orange punctuation lands |
| 1270–1650ms | Paper and mark dissolve with 4.5% scale reduction and a slight lift |

The inline gate runs before hydration and marks the session at entry. It dismisses on input, history changes, page exit and motion preference changes. Layer-only hydration suppression accounts for the initial hidden attribute. CSS hides the layer at 1650ms. A separate 1700ms safety timer covers a stalled timeline. An initial timer fired too early during bundle evaluation. The fallback now aligns to the CSS animation start time, retaining the initial timeout if a frame never arrives. The underlying main, skip link and navigation remain server-rendered and interactive. Script blocking leaves the decorative element hidden.

## Responsive and visual results

The [30-size matrix](../artifacts/review/4d/matrix/log.json) uses Chromium 161 at DPR 1 and 100% zoom. All 30 passed without horizontal overflow or clipping. The mark follows the reference 9.2% width rule, 48px target minimum, 180px cap and 25% available height cap, with an extra 24% width cap for very narrow views. Stroke, reveal and exit distances follow letter size and the measured mark. The slash initially shifted visible ink up by as much as 4px. After allowing for its rotated overhang, maximum ink-center deviations were 0.5px horizontally and 1px vertically.

| CSS viewport | Type | Mark width |
| --- | ---: | ---: |
| 320×640 | 48 | 159.1 |
| 390×844 | 48 | 159.1 |
| 393×877 · Realme emulation | 48 | 159.1 |
| 844×390 | 77.6 | 257.4 |
| 768×1024 | 70.7 | 234.3 |
| 1440×900 | 132.5 | 439.3 |
| 1536×730 · MSI emulation | 141.3 | 468.6 |
| 2560×1440 | 180 | 596.9 |

Native [200% zoom](../artifacts/review/4d/zoom/log.json) in Chromium 159 produced 720×450, 768×365 and 320×640, all centered without horizontal spill. The phone test changes available height, rotates to landscape and verifies an asymmetric safe rectangle and touch dismissal. No physical Realme or MSI measurements, Safari, Firefox or screen-reader testing. The gallery includes 109 distinct images and three decoded browser recordings. Keyframes were sampled from paused CSS timelines. Recordings include startup and a short hold, with the monitor video saved at half resolution. [Recorded animation events](../artifacts/review/4d/motion/log.json) show 1.65s in each case. First paint to completion measured 1.644s on mobile, 1.662s on laptop and 1.614s on monitor.

[Previous views](../artifacts/review/4d/after/log.json) cover all six sections, all three studies and the composer at three sizes. **The final export matched all 30 approved captures pixel for pixel.** One earlier build showed nine edge pixels of difference on the 2560×1440 composer. The [previous](../artifacts/review/4c/final/idle-2560x1440.png) and [current](../artifacts/review/4d/after/idle-2560x1440.png) views now match. No Contact styles, copy or transport changed.

## Loading measurements

Three fresh Chromium contexts per size per build against the uncompressed local static export. Values are medians in milliseconds from the [baseline](../artifacts/review/4d/before.json) and [final build](../artifacts/review/4d/release.json). Each sample observed the page for another 1950ms after load and font readiness. FCP and LCP coincided in these samples. Browser paint metrics can precede the end of the intentional transition.

| Size | FCP before → after | LCP before → after | Load event before → after | CLS before → after |
| --- | ---: | ---: | ---: | ---: |
| 390×844 | 200 → 212 | 200 → 212 | 223.8 → 240.7 | 0 → 0 |
| 1440×900 | 208 → 176 | 208 → 176 | 224.8 → 196.7 | 0 → 0 |
| 2560×1440 | 188 → 224 | 188 → 224 | 192.4 → 226.0 | 0 → 0 |

The mobile and monitor paint medians rose 12ms and 36ms. Laptop paint fell 32ms. The local sample is small and startup varies with machine load. These figures do not establish field Core Web Vitals or interaction latency. HTML was 43,436 → 48,857 bytes, CSS 57,746 → 60,116, external JavaScript 505,578 → 505,597, fonts unchanged at 48,368. The total increase was 7,810 uncompressed bytes with 13 resource entries in both versions.

The preliminary font swap moved the stroke 3–8px and caused small shifts. Reserving the measured Inter advances eliminated shifts in all nine final samples and on all three deliberately delayed font loads. Home, About and Experience checks now wait for dismissal before their respective animation waits or screenshots. All earlier assertions remain.

## Engineering checks

| Command | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 34/34 filenames and sizes, three new records, source hashes unchanged |
| `node --test tools/content.test.mjs` | All 17 original cases passed |
| `npm run lint`, `npm run typecheck` | Passed |
| `npm run build` | Next 16.5.3, all six targets exported including the three study routes |
| `npm run test:e2e -- --workers=1 splash.spec.ts -g "timeline" --repeat-each=5` | Five consecutive exact 1.65s completions |
| `npm run test:e2e -- --workers=1` | [276/276 passed](../artifacts/review/4d/release-full.log) in 4.3 minutes with one worker, no skips, 246 retained and 30 added |
| `git diff --check`, `git status --short --untracked-files=all` | Whitespace clean. 13 modified and four new paths. Nothing staged |

The first targeted run exposed floating point rounding in Chromium's derived 300ms end time. The test normalizes that computed number to nine decimal places. The first broad run was stopped for the font shift and canceled animation promises. A subsequent 275/276 run lacked a completion event during a timing check. The final gate uses the actual animation start, and the test checks CSS visibility, the hidden property and the exact animation event duration. No timeout extensions or retries. The regression process used temporary Node heap settings of 256MB old space and 4MB semi-space.

## Changed files

- `src/app/layout.tsx`, `src/content/site.ts`, new `src/components/AnkanSplash.tsx` and `src/components/AnkanSplash.module.css`
- New `tests/e2e/splash.spec.ts` plus `tests/e2e/home.spec.ts`, `tests/e2e/about.spec.ts` and `tests/e2e/experience.spec.ts`
- `docs/ARCHITECTURE.md`, `docs/ACCEPTANCE.md`, `docs/DESIGN.md`, `docs/EDIT_CONTENT.md`, `docs/REFERENCES.md`, `docs/reference-index.json` and new `docs/SPLASH_REVIEW.md`
- `AI_HANDOVER.md` and `DEVELOPMENT_PROGRESS.md`

The original domain plan at this checkpoint was superseded by the 5C owner correction. See [SEO architecture](SEO_ARCHITECTURE.md). The local evidence folder is ignored. Use `artifacts/review/4d/release-full.log` and `release-full-results/.last-run.json` for the final result. Older logs document intermediate problems.

Suggested commit after manual approval is `feat(splash): add responsive once-per-tab cinematic intro`.
