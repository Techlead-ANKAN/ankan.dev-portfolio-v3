# AI handover · Portfolio V3

**21 December 2026 · Milestone 1B · Implemented and verified, owner review pending.** 1A approved at `9fa629e`. A, B and C1–C4 complete. Stop for owner review. Begin 1C only with explicit authorization. No authorization for 1C.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Current checkpoint

A, B and C1–C4 complete. 29/29 references, 7/7 content tests, lint, typecheck, static export, 30/30 Chromium tests, three primary visual comparisons and git diff --check passed. Vector material and type rasterization differences remain. Projects destination and navigation ruler deferred. Read [1B changes, commands and evidence](DEVELOPMENT_PROGRESS.md#milestone-1b-homepage-and-stack). No new dependencies. The stack is a hand-drawn SVG with separate vector leaders and editable HTML labels. No original standalone artwork was found.

## Recovery

Stop for owner review. Begin 1C only with explicit authorization. Remaining work · Owner visual approval and manual Git review. Recheck `git status --short -uall` in `Portfolio-V3-Codex-Handoff/` under `C:/IMPORTANT/Portfolio.Ankan.Latest`. Preserve the private sibling `../Reference/` and all local edits. Read AGENTS.md and both logs. Use Node 24 with the existing lockfile. Run `npm ci` only if needed. Run `node tools/check-references.mjs "../Reference"`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` and `git diff --check`. Playwright serves the current export on port 4173. Check that port 4173 is free first and leave unrelated processes alone. Update both logs. No automatic staging, commits, pushes or deployments.

## Final 1B review

- The existing dev server at http://localhost:3000 returned 200. Use `npm run dev` if stopped. Production review PNGs in `artifacts/review/1b/` are `monitor-2560x1440.png`, `laptop-1440x900.png` and `mobile-390x844.png`.
- All nine widths passed. The 320px view scrolls vertically. Shadows, reflections and type rasterization differ slightly from the approved images. The missing ruler is intentional. The configured CTA fragment has no Projects section yet.
- Manual commit review pending. Keep the separate Next-generated `AGENTS.md` diff visible to the owner. Nothing staged or pushed. No changes to the private references. Retain 1B captures when adding navigation tests in a later milestone.

## Inputs to resolve before affected reviews

- Standalone bridge photo, Wild By Nature tiger preview and orange cable are absent. The screenshots are visual guides only. Inter now ships locally through Fontsource with its OFL notice. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
