# AI handover · Portfolio V3

**21 December 2026 · Milestone 1A · Ready for review.** Milestone 0 approved. Checkpoints A, B and C verified. No portfolio sections implemented. Stop for owner review. Only after explicit 1B approval, check the original stack artwork against the three Home references before replacing the temporary title.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Current checkpoint

A static foundation, B design system, C layout and browser verification. 29/29 references, 7/7 content tests, lint, typecheck, static build and 10/10 Chromium tests passed. See [the checkpoint record](DEVELOPMENT_PROGRESS.md#milestone-1a-foundation-and-design-system) for files, package versions, exact commands and known issues. No 1A blocker. Standalone stack artwork remains unresolved for 1B.

## Recovery

Work in `Portfolio-V3-Codex-Handoff/` beside read-only `../Reference/`. Verify `git rev-parse --show-toplevel` is `C:/IMPORTANT/Portfolio.Ankan.Latest`. Run `git status --short --untracked-files=all` and preserve uncommitted work. The approved baseline was `413bc70`. Read [AGENTS.md](AGENTS.md), the latest checkpoint and relevant docs. Use Node 24, npm and the existing lockfile. If dependencies are missing, run `npm ci`. Do not scaffold again. Update both logs at each checkpoint. No automatic commits, pushes or deployments.

Stop for owner review. Only after explicit 1B approval, check the original stack artwork against the three Home references before replacing the temporary title. Remaining work · Owner review and manual Git decision only. Stop before 1B until explicitly approved.

## Verification and files

The title-only page is intentional. The new app, shared container, tests and configuration live in `src/app/`, `src/components/`, `tests/e2e/` and the application root. Existing content changes are limited to `src/content/theme.css`. The repository ignore file and both tracking files were updated. No staging or publishing. See the checkpoint record for the complete file list, dependencies and commands.

On Node 24 from the app root, run `node tools/check-references.mjs "../Reference"`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run test:e2e`. Install the browser with `npx playwright install chromium --only-shell` if missing. Playwright serves the current export on port 4173. No server remains running. Three ignored captures are in `artifacts/review/1a/`. Owner review and any Git operations remain manual.

## Inputs to resolve before affected reviews

- Standalone stack artwork, bridge photo, Wild By Nature tiger preview and orange cable are absent. The screenshots are visual guides only. Inter now ships locally through Fontsource with its OFL notice. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
