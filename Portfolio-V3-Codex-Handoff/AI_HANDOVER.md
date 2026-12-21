# AI handover · Portfolio V3

**Milestone 2B.1 · Engineering verified, visual approval pending.** Wait for explicit owner visual approval of 2B.1. Review the gallery and concurrent playback first. No authorization for 2C.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Current checkpoint

Master at `c3a0160` with pre-existing uncommitted 2B and owner edits. Preserve prior work, all 31 references, earlier captures and the About placeholder.

**Cumulative changed files** `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `tests/e2e/home.spec.ts`, `tests/e2e/about.spec.ts`, `tests/e2e/experience.spec.ts`, `src/content/theme.css`, `src/components/sections/Home.module.css`, `src/components/sections/About.module.css`, `src/components/sections/Experience.module.css`, `src/components/sections/Experience.tsx`, `src/components/PreviewPlayer.tsx`, `src/content/experience.ts`, `docs/REFERENCES.md`, `public/media/Experience-Wild-By-Nature-Motion.mp4`, `public/media/Experience-Wild-By-Nature-Motion.webp`, `src/app/globals.css`, `tests/e2e/navigation.spec.ts`, `AGENTS.md`, `docs/DESIGN.md`, `docs/ACCEPTANCE.md`, `docs/ARCHITECTURE.md`, `docs/RESPONSIVE_AUDIT.md`. Review output in `artifacts/review/2b.1/` is ignored.

### 2B.1 A

Read owner specification and required docs, source, registry, Next guide, test suites and dependency inventory. Owner WebPs were unavailable, so used supplied descriptions and local export. Redirected baseline captures before running unchanged assertions. Baseline records in before/measurements.json and 36 viewport PNGs cover all 12 CSS sizes, default 100% Chromium zoom, DPR 1.

31/31 references, 7/7 content, lint, typecheck and export passed. 83/84 baseline browser tests passed, 0 skipped. The temporary navigation fixture sometimes found three links instead of six (2/3 passed on isolated repeat). Audit causes in B and retain the fixture assertion.

### 2B.1 B

Inspected every baseline at the three primary sizes and nine supplementary sizes. Width-only plate and heading calculations, independent About frame height, unbounded desktop video widths and 8px second-row top padding cause the main issues. At 1440×700, initial ruler clearance for Home, About and Experience was +3, −63 and −75px. At 1536×730 it was +1, −70 and −90px. Phone About and the 1024px desktop layout have usable proportions. Preserve the approved palette, illustration, dates and body copy.

No baseline horizontal overflow. Measurements confirmed a shortage of vertical space and weak mobile separation. Implement C using section-specific width and height limits and independent mobile spacing.

### 2B.1 C

Introduced dynamic viewport and usable-height tokens. Home balances the name and plate artwork separately. About centers the columns and caps the frame by height. Experience uses taller mobile divider gaps and independently bounded desktop frames. Keep natural scrolling for short screens.

Production build and 36 preliminary geometry checks passed for width. At 1440×700 About now clears the ruler by 56px. Final tuning and target assertions pending. Continue D with section-level visibility, explicit independent user intent and exact supplied filenames.

### 2B.1 D

Replaced selection and per-entry observers with shared section and document visibility and independent play, pause and automatic states. Removed the employer label toggle. Renamed only the two untracked 2B production Wild copies to the supplied hyphenated stem. Only two URL literals changed in the owner's module. The Mentor Flow URL is reserved for future detail despite the different existing architecture description. No detail media shipped.

Fixed a local visible selector name collision caught by the build. Rebuilt and verified concurrent playback in Chromium at 390×844 (both 0.539→1.097s). On return the paused clip stayed at 1.171s and the other resumed. Continue E with production regression tests, real zoom and full before/after evidence.

### 2B.1 E

Reviewed all 36 before and 36 after views at DPR 1. Updated measured frame targets, tested scroll end and added 8px of room for focus outlines. Wait for hydrated fragments before injecting navigation fixtures and the animation frame before reading sticky geometry. Verified concurrent loops, independent controls, real background tab, simulated playback denial and reduced motion. Native 200% reflow down to 320 CSS px passed.

31/31 references, 7/7 content, lint, typecheck, static export and git diff --check passed. After correcting a duplicate test title, a parallel run exhausted memory (91/98). Serial testing exposed a measurement race (97/98). Final npm run test:e2e -- --workers=1 passed 101/101 with zero skips. See before/after measurement files, playback.json, tab.json, focus.json and zoom/log.json. Continue F with permanent standards and changed player ownership documentation.

### 2B.1 F

Made the 12-size review, zoom, safe-area and focus handling, bounded responsive values, independent motion and owner acceptance mandatory for later sections and case studies. Updated only the two architecture rows affected by moving visibility to Experience and playback intent to the individual player.

Cross-checked documented dimensions with theme and section modules. Kept project selection separate from Experience. Finish G with the measured comparison, integrity checks, preview and owner review package.

### 2B.1 G

See [the engineering report](docs/RESPONSIVE_AUDIT.md) and [local comparison gallery](artifacts/review/2b.1/index.html). Checked all 92 links, 72 primary and supplementary viewport captures and 14 continuous scroll views. Direct entry and reload passed on the export and localhost:3000. The two Wild URL changes are the only owner content edits. The private references and historical 2B review folder retain their original hashes.

31/31 references, 7/7 content, lint, typecheck, static build and 101/101 Chromium tests passed. After restoring the marker assertion and saving the focus checks, one repeat hit a worker memory failure and tap timeout (99/101). Full rerun passed with one worker and process-local memory limits. No skips. No staging or deployment. Wait for explicit owner visual approval of 2B.1. Review the gallery and concurrent playback first.

## Recovery

Wait for explicit owner visual approval of 2B.1. Review the gallery and concurrent playback first. Check `git status --short -uall`, AGENTS.md, docs/DESIGN.md, docs/ACCEPTANCE.md and both logs first. Work in Portfolio-V3-Codex-Handoff on Node 24. Preserve owner content and the historic 2B record. Run the reference checker against ../Reference, content tests, lint, typecheck, build, test:e2e and git diff --check. Playwright serves the export on port 4173. No stage, commit, push, deploy or 2C.

## Inputs to resolve before affected reviews

- Standalone bridge photo and orange cable are absent. Wild By Nature overview includes the tiger. The screenshots are visual guides only. Inter now ships locally through Fontsource with its OFL notice. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
