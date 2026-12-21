# AI handover · Portfolio V3

**21 December 2026 · Milestone 1C · Implemented and verified, pending owner review.** 1B approved at `8c8731d`. Stop for owner review. Require explicit authorization before starting 2A. No authorization for 2A.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Current checkpoint

1B committed on master at `8c8731d`. Clean initial tree. Work is local in `Portfolio-V3-Codex-Handoff/`. No dependency changes or changes to the private sibling `../Reference/`.

**Cumulative files** `src/app/layout.tsx`, `src/components/SectionRuler.tsx`, `src/components/SectionRuler.module.css`, `src/components/sections/Home.module.css`, `src/content/site.ts`, `src/content/theme.css`, `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `src/app/globals.css`, `src/components/sections/Home.tsx`, `tests/e2e/home.spec.ts`, `tests/e2e/navigation.spec.ts`.

### 1C A

Reviewed the roadmap, three Home references, source, tests and Git baseline. Added SectionRuler after main, a responsive SVG scale, accent pen, shared height and safe-area allowance. Kept the approved site.navigation order and short labels. Unavailable labels are disabled text. Reserved space in Home without changing the stack. `node tools/check-references.mjs "../Reference"` matched all assets. A Chromium probe of out/ found one Home anchor and inspected the nine sizes. Prevented desktop labels from shrinking inside their alignment slots after the probe. Recheck in C. No review captures yet.

29/29 references, npm run typecheck, lint and build passed. Only Home exists. Dynamic behavior and final layout checks pending. Continue with B, implement and test native anchors and scroll tracking.

### 1C B

Added native hash links, a single frame-coalesced geometry check with resize and DOM observers, sticky positioning with multiple sections, reduced-motion-aware marker animation and bottom scroll padding. No scroll-driven history writes. The approved CTA retains `/#projects` and describes availability via title and aria-description until 3A. Remove this description when Projects ships. Playwright tested focus, touch, history, scroll, motion and no-JS Home. Scoped the static stack list check to its figure to distinguish it from the new list and directed future captures to `artifacts/review/1c/`. No production fixtures.

npm run typecheck, lint and build passed. npm run test:e2e -- navigation.spec.ts --reporter=list passed 5/5. Only Home is live. Multi-section verification is fixture-only. Continue with C, compare production renders at the three primary sizes and measure all nine.

### 1C C

Compared each Home reference with its Chromium production render at DPR 1 and 100% zoom. Above y=753 mobile, 779 laptop and 1247 monitor, RGB pixels match the approved 1B captures exactly. No illustration edits. Matched rail rhythm, tuned the mobile spacing and added a metric-adjusted fallback after the first Home run passed 13/20 with seven delayed-font shift failures. Retest 20/20. Fixed tablet overlap seen at double text size by allowing the ruler alone to scroll. Probe with Chromium's safe area override at 390×844 reserved 34px, with the ruler starting at y=719 and illustration ending at y=705.5.

| Production capture under `artifacts/review/1c/` | Comparison against Home reference |
| --- | --- |
| `mobile-390x844.png` | Rail y=761. Home marker bounds x=34–43 y=753–786 match. Label edges differ by up to 2px. Slightly different dot and plate details. |
| `laptop-1440x900.png` | Rail y≈789. Marker matches x=143–155 y=779–821. Minor tick and glyph differences. CTA remains 1px lower than the reference. |
| `monitor-2560x1440.png` | Rail y≈1262. Marker x=257–275 starts at y=1248 and ends 1px lower. Some line weights and type edges differ. Cover reflections and ground shadow remain approximate. |

Checked 320×640, 390×844, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1440. All clear of Home content with no horizontal overflow. Narrowest layout scrolls vertically. At 200% text, tested 320 and 768 with isolated destinations.

npm run build passed and npm run test:e2e -- home.spec.ts navigation.spec.ts --reporter=list passed 36/36 after corrections. Small type and artwork differences. Only Home is live. Continue with D, run all mandatory commands and recheck screenshots and Git.

### 1C D

Final run from the application directory on Node 24.7.0.

- `node tools/check-references.mjs "../Reference"` matched all 29 filenames and sizes. Reviewed the Home trio separately.
- `node --test tools/content.test.mjs` passed 7/7. `npm run lint`, `npm run typecheck` and `npm run build` passed. Static output under `out/` includes Home and Next's not-found page.
- `npm run test:e2e` passed 47/47 including the original 30 and 17 navigation checks. Zero failures or skips in the final suites. Chromium production preview on 127.0.0.1:4173. Verified safe-area behavior with Emulation.setSafeAreaInsetsOverride after an initial probe used an unsupported method name. No physical phone or Safari checks.
- Final captures in `artifacts/review/1c/` are the three named in C. Rechecked dimensions, marker bounds and identical above-ruler RGB against 1B after regeneration. At 320×640 the document is 692px tall. Touch areas measure at least 44×44 CSS pixels at all nine sizes.
- `git diff --check` passed. Nonblocking Windows line-ending and terminal color warnings. Nine tracked modifications, three untracked additions, no staged changes. Captures, export and Reference remain ignored. Existing http://localhost:3000 returned 200 with Sections markup. Use `npm run dev` if stopped or `npm run preview` after building.
- Real section synchronization still requires later content. Home uses native anchors. The other ruler items are unavailable. `/#projects` on the pre-existing CTA only changes the fragment until 3A. For a future authorized 2A, first resolve the missing standalone `public/media/kolkata.png` source against the three About references. No About implementation started. No automatic commit, push or deployment.

29/29 references, 7/7 content tests, lint, typecheck, static build, 47/47 Chromium tests and git diff --check passed. Home only. Other sections tested in fixtures. Visual differences in C. Projects CTA has no live target. Stop for owner review. Require explicit authorization before starting 2A.

## Recovery

Stop for owner review. Require explicit authorization before starting 2A. Recheck `git status --short -uall` in `Portfolio-V3-Codex-Handoff/` under `C:/IMPORTANT/Portfolio.Ankan.Latest`. Preserve the private sibling `../Reference/` and all local edits. Read AGENTS.md and both logs. Use Node 24 with the existing lockfile. Run `npm ci` only if needed. Run `node tools/check-references.mjs "../Reference"`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` and `git diff --check`. Playwright serves the current export on port 4173. Check that port 4173 is free first and leave unrelated processes alone. Update both logs. No automatic staging, commits, pushes or deployments.

Keep the original 1B captures in `artifacts/review/1b/`. No automatic work on 2A.

## Inputs to resolve before affected reviews

- Standalone bridge photo, Wild By Nature tiger preview and orange cable are absent. The screenshots are visual guides only. Inter now ships locally through Fontsource with its OFL notice. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
