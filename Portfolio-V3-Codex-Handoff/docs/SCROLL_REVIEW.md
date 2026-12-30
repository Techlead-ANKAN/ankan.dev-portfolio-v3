# SCROLL-01 — Review and Acceptance

30 December 2026 · Engineering verified locally. Manual visual approval pending. No staging, commit, push, deployment or subsequent milestone.

[Try the local portfolio](http://127.0.0.1:4260/) · [Review screenshots and recordings](http://127.0.0.1:4261/) · [Architecture](SCROLL_ARCHITECTURE.md) · [Owner guide](SCROLL-01-CODEX-GUIDE.md)

## Checkpoints

- [x] A — Located the guide in the application docs and the approved video in the sibling Reference/Scroll Animation folder. Inspected the original 21.13 s video locally. Captured baseline from 6065c98 with the supplied documents present.
- [x] B — Implemented index-only layered motion and inspected the five transition pairs.
- [x] C — Integrated the ruler, interruption and passive wheel completion. Kept native links, scrolling and browser history.
- [x] D — Verified long content, small screens, keyboard, focus, touch and reduced motion.
- [x] E — Corrected wheel timing, WebKit scroll anchoring and short-screen range. Verified the final export, performance, responsive matrix and complete regression suite.
- [x] F — Recorded design decisions, evidence and restart instructions here and in both project logs.

## Acceptance checklist

| Requirement | Local result |
| --- | --- |
| Approved forward and reverse motion | Compared the live midpoint at 1440 × 900 with the video at 2.18 s and reverse at 15.88 s. The outgoing panel recedes, the incoming edge rises with orange registration details and the track stays visible. Same geometry on reversal. Owner judgment pending. |
| Input and completion | Slow accumulated movement, deliberate reversal, interrupted settling, rapid direction changes and small deltas passed. A 15px native Edge scrollbar was dragged to y1393 and remained there after release. Wheel up/down reached y0 and y900 in all three engines. A direct jump interrupted motion at Projects, y2700. |
| All six sections and long content | 420 adjacent midpoint checks and 462 endpoint samples across 42 engine/size combinations. A 2000px test composition scrolled to its bottom before the next sheet. No extra Contact tail. |
| Ruler and history | At 25%, 50% and 75%, Chromium's desktop pin and leading edge were within 1px of expected positions. No scroll history entries. Direct navigation, project queries, reload, back/forward, and return from Blog at y2200 passed. |
| Responsive | 14 guide sizes per engine, a 16-step live width sweep per engine, touch swipe and orientation switch. 120 native zoom views at 100%, 125%, 150% and 200%. |
| Keyboard and accessibility | Tab, arrows, Space, Shift+Space, Page Up/Down, Home/End, form focus, Escape, inert project overlay and runtime reduced-motion changes passed. One existing axe rule is documented below. |
| Existing functionality | Regression suite passed. Both Experience clocks advanced together from 1.200/1.166 s to 1.709/1.675 s. Tested project selection, skills progression, splash, mocked form responses, case-study deep links, static anchors and no-script content. |
| Routing and SEO | Verified the blog index, published article and all three studies in each browser. No stack on those routes. Canonicals, static HTML, JSON-LD, sitemap, robots, favicon and published/internal targets checked. No new page or indexable fixture. |
| Review evidence | Six local videos decoded and advanced in Chromium. All 508 linked gallery media paths responded. Matched 18/18 primary resting screenshots pixel for pixel. |

### Visual interpretation

The video supplies the motion, while approved live page layouts supply the artwork, content, typography, ruler and Blog button. The rear layer reaches 91% width and the front 95% at midpoint. Only the paper edge tilts. No progressive text hiding or forced tour. The reference's orange edge and tab are tied to progress, so pausing the scrollbar freezes them. The 350–530 ms completion runs only for deliberate desktop wheel gestures after a 150 ms pause. At smaller widths or short heights the content moves natively with continuous pin tracking. Reduced motion removes depth, automatic completion and interpolation. The section IDs, natural heights and author content are unchanged.

Of 241 Chromium screenshot pairs, 224 were identical. Among the 78 six-section resting views, only Home at 320 × 640 differed, with 709 pixels confined to the ruler at y600–626 after changing its sticky inset. The other differences were two 2560/3440-wide form captures at different focus states (close control versus first field) and fourteen captures with 1–29 pixels each around controls or edges. The large form comparison and the short Home pair were inspected separately. Geometry checks found zero document overflow and zero horizontally outlying measured items across 221 final records. Comparisons used DPR 1 and reduced motion for reproducible posters. The transition screenshots and recordings use motion enabled except for the explicit reduced demonstration.

## Test results (actual counts and failures)

| Command or local check | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 34/34 indexed filenames and sizes. The new owner MP4 was inspected separately. |
| `node --test tools/content.test.mjs tools/blog.test.mjs` | 27/27 passed. Existing package module-type warning retained. |
| `npm run lint` and `npm run typecheck` | Both passed. |
| `npm run build` | Content preflight, blog preparation, 14/14 generation tasks, static export finalization and social assets passed. |
| `npm run test:seo` | Five tests, four portfolio pages, two blog pages and 16 internal targets passed. |
| `npm run test:e2e -- --workers=1` | 289/289 passed in 4.5 min. All 283 previous tests retained, six added. No retries or skips. Prior baseline navigation/responsive subset 33/33. |
| Static HTTP | 18/18 status checks, including public blog and study pages, missing and reserved routes, draft exclusion and crawler assets. |
| Separate temporary builds | Empty and long fixtures each passed 390 × 844, 1280 × 720 and 2560 × 1440. Empty experience, projects, education, story, social and skills lists remained navigable. The expanded build added six long employers and a custom destination. The reserved study paths returned 404 in both builds. No fixture edits in the working source. |
| Cross-browser export | Chromium 161.0.8219.4, Firefox 162.0.1, WebKit 27.2 on Windows. 42/42 passed. No errors in the final matrix log. |
| Accessibility comparison | axe-core 4.14.1, WCAG A/AA 2.0 and 2.1 tags. Four scans per version across desktop and phone at rest and in motion. Identical result on each scan, 29 rules passed and one existing label-content-name-mismatch finding on the Wild By Nature link. No new finding. |
| Git | Whitespace checks passed. Windows line-ending warnings only. No staged files. |

**CSS viewports** were 320 × 568, 360 × 800, 390 × 844, 412 × 915, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864, 1920 × 1080, 2560 × 1300, 2560 × 1440 and 3440 × 1440. The separate 13-size comparison includes 320 × 640, 412 × 924, 1440 × 700 and 1536 × 730. Zoom used Chromium's extension API with reduced motion for content reflow at 1440 × 900, 1536 × 730 and 640 × 1280, down to 320 CSS px.

### Findings resolved during verification

1. A single wheel gesture sometimes stopped at y450. Chromium had applied the delta before the passive handler read scrollY. The assist now compares with the previous scroll event. A repeat test and all three engines confirmed forward and reverse completion.
2. A translated sticky ruler inflated initial document height at 320 × 568 from 4626 to 4738px in Chromium. Moving the sticky bottom inset instead kept the range stable. A dedicated regression covers the short screen.
3. WebKit sometimes moved from y450 to y917 as the outgoing layer lifted. Disabling scroll anchoring for the desktop index sections stopped that feedback. Verified an unchanged native offset on reversal and all 14 WebKit sizes.
4. The old local screenshot helper expected obsolete form text and the first matrix helper tried to use session storage on about:blank. Corrected the ignored review copies and reran. No project assertion was removed.

## Performance baseline versus implementation

Local loopback, unthrottled. The three-sample median LCP used separate Chromium contexts with the normal first visit. CLS was zero on every sampled load. The 390px result varied from 136–196 ms on the final build. These small samples do not establish a field trend.

| CSS viewport | LCP before | LCP after | CLS before / after |
| --- | ---: | ---: | ---: |
| 390 × 844 | 156 ms | 188 ms | 0 / 0 |
| 1440 × 900 | 208 ms | 156 ms | 0 / 0 |
| 3440 × 1440 | 216 ms | 192 ms | 0 / 0 |

Frame checks used the same 3.2 s scripted Home → Experience → Home scroll with splash bypassed. Values are requestAnimationFrame callback rates and p95 intervals, not a hardware presentation counter. Edge used the NVIDIA GeForce RTX 3060 Laptop GPU, D3D11 compositing enabled. The Chromium headless shell reported software compositing. The accelerated baseline was rebuilt separately from the original index and ruler sources. No screen recording ran in the final frame sample.

| CSS viewport | GPU callbacks/s before → after | GPU p95 after | Software callbacks/s before → after |
| --- | ---: | ---: | ---: |
| 390 × 844 | 136.8 → 136.1 | 13.8 ms | 57.2 → 56.9 |
| 1440 × 900 | 112.3 → 106.8 | 14.0 ms | 53.2 → 49.7 |
| 2560 × 1440 | 126.8 → 118.7 | 13.9 ms | 53.2 → 39.8 |

The measured accelerated cadence exceeded the 60 Hz target. Large software-composited viewports have a measurable cost. Homepage JS changed from 512,335 to 517,079 bytes and CSS from 69,092 to 71,908 bytes. Per-file gzip totals increased by 1,724 JS and 1,006 CSS bytes. Static HTML changed from 57,250 to 57,592 bytes. No new packages or animation media. Initial video transfer remained zero.

## Review evidence paths

All paths below are under the ignored `artifacts/review/scroll-01/`. Reference samples are private and excluded from the gallery.

- [Gallery](../artifacts/review/scroll-01/index.html), `baseline/`, `after/`, `verify/`, `comparison.json`, `home-compare.jpg`, `form-compare.jpg` and `transitions.jpg`. The verified before screenshots are in `baseline/`. Earlier exploratory runs are superseded.
- `recordings/{laptop,monitor,mobile,ruler,settle,reduced}.webm`. The first three include both directions at scripted offsets. The ruler and settle videos exercise actual clicks and wheel input. The monitor capture is encoded at 1600 × 900 from 2560 × 1440 CSS pixels. These clips show the implementation, not the owner concept.
- `verify/matrix.json`, `verify.log`, `zoom/log.json`, `cross-input.json`, `extra.json`, `before/extra.json`, `empty-check.log`, `long-check.log`, `static-http.json` and `preview-check.json`.
- `performance-before.json`, `performance-after.json`, `{before,after}/{gpu,frames}.json`, `{references,node,lint,type,build,seo,full}.log`.

## Changed-file inventory

- Index and paint rules in `src/app/page.tsx` and new `src/app/stack.css`.
- Navigation in `src/components/SectionRuler.tsx`, `src/components/SectionRuler.module.css`, new `src/components/developerStack.ts` and new `src/components/scrollAssist.ts`.
- New `tests/e2e/scroll.spec.ts`. Existing tests unchanged.
- Both supplied templates completed in `docs/SCROLL_ARCHITECTURE.md` and `docs/SCROLL_REVIEW.md`. Updated `docs/ARCHITECTURE.md`, `docs/ACCEPTANCE.md`, `AI_HANDOVER.md` and `DEVELOPMENT_PROGRESS.md`.
- The supplied untracked `docs/SCROLL-01-CODEX-GUIDE.md` remains unchanged. No content, media, dependency, deployment or reference edits.

## Local preview instructions

From Portfolio-V3-Codex-Handoff, open [the portfolio](http://127.0.0.1:4260/) and [the review](http://127.0.0.1:4261/). If the local servers have stopped, run `node artifacts/review/scroll-01/preview.cjs` with both ports free. The helper serves the export and only the gallery and its linked image/video files on loopback. If rebuilding, use `npm run build` first. For an ordinary checkout without ignored evidence, `npm run preview` serves the export on port 4173. Stop that preview before running the test suite.

## Limitations and unverified checks

Windows WebKit does not establish physical Safari behavior. Physical phone browser chrome, actual touch momentum, high-resolution trackpads, live screen readers and field performance need owner review. Native zoom and emulated touch were tested separately. The existing Wild By Nature full-card accessible name contains the company and action but omits other visible text. Its axe finding was reproduced against the baseline. Left the existing employer component unchanged. No live form submission. The private PDF draft was not published or separately exercised in this milestone. Reading routes do not mount the controller.

## Recommended Conventional Commit

`feat(navigation): layer portfolio sections with native scroll and synchronized ruler`

## Owner approval — pending

- [ ] Compare the rising edge and reverse reveal to the approved MP4 at laptop and monitor sizes.
- [ ] Scroll gently, reverse during a settle, drag the scrollbar and jump from Home directly to Contact.
- [ ] Check both Experience videos, project expansion, Skills and Contact fields. Do not send a message unless intended.
- [ ] Review a short phone, portrait/landscape, 200% zoom and reduced motion.
- [ ] Open the Blog and each case study, then return using browser history. Check a direct fragment after refresh.
- [ ] Approve the motion and resting layouts explicitly before any release action.
