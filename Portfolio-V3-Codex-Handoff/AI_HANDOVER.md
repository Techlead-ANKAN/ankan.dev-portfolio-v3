# AI handover · Portfolio V3

**21 December 2026 · Milestone 2A · Engineering verified, photo and visual approval pending.** 1C approved at `6ca451d`. Stop for owner review. Final visual acceptance awaits the approved photo and crop verification. No 2B authorization.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Current checkpoint

Work from `Portfolio-V3-Codex-Handoff/` on master. Clean baseline at `6ca451d`. Keep private `../Reference/` read-only. No dependencies added.

**Cumulative files** `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `src/app/page.tsx`, `src/components/sections/index.ts`, `src/components/sections/About.tsx`, `src/components/sections/About.module.css`, `src/content/about.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/SectionRuler.tsx`, `tests/e2e/navigation.spec.ts`, `tests/e2e/home.spec.ts`, `src/components/SectionRuler.module.css`, `tests/e2e/about.spec.ts`.

### 2A A

Reviewed instructions, docs, tests, installed Next image guidance, Git and the three native About PNGs. The copy matches about.ts. Measured photo frames at x/y with width × height. Monitor 193/138, 930×995. Laptop 88/91, 560×610. Mobile 24/26, 342×217 above text. Desktop education pairs share rows, mobile stacks them. No standalone photo in workspace or named source in Git history. Do not extract or substitute. Keep /media/kolkata.png configured, show an explicit temporary placeholder and defer photo review.

Reference checker matched 29/29. Captured SHA-256 baselines for all 29 files in memory. Continue with B, implement About after Home and reserve the measured frame.

### 2A B

Added an ordered component registry for Home and About, the #about section, labeled figure, location caption, h2, story and education definition list. Existing content drives all facts. about.photo.available is false, preventing requests for the missing file. The future image uses a reserved, monochrome cover frame. No Home or theme changes. Browser probe on out/ measured the three target frame dimensions and origins and found no page-width overflow at nine sizes.

npm run typecheck, npm run lint and npm run build passed. Continue with C, expose both anchors in the static export and test actual navigation.

### 2A C

The registry now supplies both initial anchors to SectionRuler in static HTML. Four future labels stay disabled. Updated one-section assumptions, scoped figure selectors, checked the reserved space at the end of short Home layouts and moved Home viewport captures to artifacts/review/2a/home-*.png. Fixtures cover only absent sections. First build caught a test DOM type error, fixed via getBoundingClientRect. The first 19/20 navigation run exposed Chromium restoring y=367 after fast clicks. Replaced global scroll padding with a scroll margin on focused main content, keeping sticky anchors outside that rule. Verified real clicks, single active change per scroll direction, keyboard, touch, motion, direct entry, refresh and history.

npm run build and npm run test:e2e -- navigation.spec.ts home.spec.ts --reporter=list passed 40/40 on rerun. Continue with D, compare typography, spacing, active marker and Home captures at all requested sizes.

### 2A D

Calibrated grid, label, paragraph widths, line heights, location tag and education dividers from separate comparisons of the three references. Preserved the phrase “web app” with a nonbreaking space in about.ts. Tuned monitor spacing independently. Shared the ruler's fallback font metrics in globals.css for education alignment. On short screens, use the existing geometry check to keep the sticky ruler out of the first illustration until Home's reserved space reaches the viewport edge. No Home source or artwork changes. Verified all nine widths, 320×640 uses natural vertical scroll. Matched primary frame bounds. Provisional captures in artifacts/review/2a/ show small glyph, tick and marker differences, with the original photo still pending. Adjusted the narrow education gap and tablet end padding before final checks.

Home and navigation rerun passed 40/40. Direct #about delayed-font probes showed no shifts at nine widths. Home RGB comparison matched desktop and differed at seven mobile marker-edge pixels. Continue with E, test About and rerun mandatory checks against the latest export, regenerate all six captures and verify Git.

### 2A E

Final verification on Node 24.7.0 from the application directory. Fixed an intermediate React lint warning and error by using scrollBy on the ruler with an explicit ref dependency. Repeated the full sequence.

- `node tools/check-references.mjs "../Reference"` matched every indexed filename and size. The 29 SHA-256 results matched the pre-edit baseline.
- `node --test tools/content.test.mjs` passed 7/7. `npm run lint`, `npm run typecheck`, `npm run build` passed. Static Home and About at / plus the Next not-found output. No standalone About route.
- `npm run test:e2e` passed 64/64 in Chromium. Foundation 10, Home 20, ruler 20, About 14. Zero failures or skips in either final suite. Includes no-JS content and anchor checks, direct #about, reload, active marker, scrolling, history, touch, keyboard, reduced motion, double text and delayed fonts. Without JavaScript, anchors work but the live marker requires hydration. No physical-device or cross-browser signoff.
- `git diff --check` passed. Nonblocking CRLF and terminal color warnings. Ten tracked edits and four untracked source/test additions. Nothing staged. Confirmed Reference, out/ and all six screenshots ignored. Dev preview http://localhost:3000/#about returned 200 with both anchor and content. If stopped, use `npm run dev`. Use `npm run preview` after building for the export on 4173.

**Production evidence** at `artifacts/review/2a/`, Chromium 100% zoom, scale 1. All About screenshots show the labeled temporary frame and active About marker. Both paragraphs match the reference line counts and wraps, with minor type edges, caption and rule differences.

| About | Home regression | Comparison |
| --- | --- | --- |
| about-monitor-2560x1440.png | home-monitor-2560x1440.png | Frame 930×995 at 193/138. Some heading edges differ by 4px and marker ends 1px lower. Home PNG identical to 1C. |
| about-laptop-1440x900.png | home-laptop-1440x900.png | Frame 560×610 at 88/91. Some heading edges differ by 3px, education by about 1px. Home PNG identical to 1C. |
| about-mobile-390x844.png | home-mobile-390x844.png | Frame 342×217 at 24/26. Label and text edges differ about 1px. Home differs on seven marker pixels only. |

All nine sizes passed. Stacked at 320×640, 390×844 and 768×1024. Two columns at 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1440. At 320×640 scroll to read the education rows above the ruler. The four remaining destinations stay disabled. CTA fragment remains unchanged until 3A.

**Photo follow-up** after an approved standalone source arrives, verify it against all three references, optimize locally, put it at `public/media/kolkata.png` or update the configured path, set `about.photo.available` to true, recalibrate both crops and rerun all checks and captures before visual signoff. No extraction from screenshots.

29/29 references unchanged, 7/7 content and 64/64 Chromium tests passed, lint, typecheck, export and whitespace checks passed. Stop for owner review. Final visual acceptance awaits the approved photo and crop verification.

## Recovery

Stop for owner review. Final visual acceptance awaits the approved photo and crop verification. Review AGENTS.md, both logs and `git status --short -uall` first. Preserve all 1B and 1C captures and edits. Read [2A record](DEVELOPMENT_PROGRESS.md#milestone-2a-about). Use Node 24 and the installed lockfile environment. Run `node tools/check-references.mjs "../Reference"`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` and `git diff --check`. Playwright serves out/ on 4173. No staging, commits, push, deploy or 2B.

## Inputs to resolve before affected reviews

- Standalone bridge photo, Wild By Nature tiger preview and orange cable are absent. The screenshots are visual guides only. Inter now ships locally through Fontsource with its OFL notice. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
