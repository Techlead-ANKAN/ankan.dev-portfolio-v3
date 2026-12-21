# AI handover · Portfolio V3

**21 December 2026 · Milestone 0 rechecked, all 29 references matched. Awaiting owner review.** Stop here. No implementation milestone has been authorized. The owner's 16 milestones in [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) supersede the combined starter stages and example prompt in [START_HERE.md](START_HERE.md).

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Verified checkpoint

- Work in `C:\IMPORTANT\Portfolio.Ankan.Latest\Portfolio-V3-Codex-Handoff`. Keep `../Reference` as a read-only sibling. Use the [audited map and issue list](DEVELOPMENT_PROGRESS.md#verified-reference-map) alongside [REFERENCES.md](docs/REFERENCES.md). No reference was moved, renamed or copied into the application.
- The owner added two MP4s. The audit changed only `DEVELOPMENT_PROGRESS.md` and `AI_HANDOVER.md`. The app remains uninitialized. No packages installed, UI built, Git changes staged, push or deployment. No preview URL or implementation captures.
- Git now resolves to `C:\IMPORTANT\Portfolio.Ankan.Latest`. A workspace repository appeared during recheck. Branch `master` has no commits, `origin` is configured, and nothing is tracked or staged. Both application and references are untracked. Protect `/Reference/` at the Git root before staging anything. An application-level ignore rule cannot cover that sibling. Leave the unrelated outer repository at `C:\IMPORTANT` untouched.
- Node v24.7.0, npm 11.12.1, Git 2.47.0.windows.2. No package.json, lockfile or existing framework. [STACK.md](docs/STACK.md) applies to this fresh application. Plan Next.js App Router with static export, React, TypeScript, npm, CSS Modules, existing theme tokens, native media, ESLint, Node tests and Playwright. No package versions pinned yet.
- From the application root, `node tools/check-references.mjs "../Reference"` exited 0 with 29/29 matching names and sizes on recheck. This resolves the earlier two missing videos. `node --test tools/content.test.mjs` exited 0 with 7/7 passing. Lint, typecheck, end-to-end tests and build cannot run until configured.
- Visually reviewed 25 PNGs, sampled the shared 20-second Inventory MP4 and inspected the animated Skills SVG as XML. Both Cognizant MP4s are present directly in `../Reference/Experience Page/`. Use `Experience-Cognizant-Motion.mp4` (1800×648) for 2B and `Cognizant-Claim-Routing.mp4` (1296×766) for 2C. Each runs 21 s at 30 fps. Six decoded samples per file confirmed the approval paths and correction loop. For desktop comparison, use 11 s for the overview and 14 s for detail. Mobile PNGs use different diagram layouts. No separate mobile MP4 was supplied. No SVG playback or application behavior verified.

## Next action and recovery

1. Wait for review and an explicit milestone assignment. Recommend **1A · Foundation and design system**. If resuming without a new assignment, report the audit and stop. Do not follow the starter prompt into Home.
2. Once assigned, read [AGENTS.md](AGENTS.md), the active [register row and session log](DEVELOPMENT_PROGRESS.md), [architecture](docs/ARCHITECTURE.md), [design](docs/DESIGN.md), [editing guide](docs/EDIT_CONTENT.md) and [acceptance checks](docs/ACCEPTANCE.md). Check `git rev-parse --show-toplevel`, `git status --short --untracked-files=all -- . ../Reference` and the files on disk. Resume from the latest checkpoint and preserve concurrent edits. Rerun the reference checker before edits and the Node tests before handback.
3. For 1A only, check the root for new manifests and lockfiles. Configure the static foundation without overwriting the starter files. If needed, scaffold in a temporary sibling and merge only new files. Keep one npm lockfile, record versions, protect private inputs and verify scripts. Validate Inter and compact mono sourcing, spacing and theme tokens. Leave the homepage and ruler to 1B and 1C.
4. Update both tracking files during longer tasks and at handback. Log actual changed paths, commands, results, skipped checks, review evidence, gaps and next action. Stop at the assigned boundary. Preserve owner approval as a separate decision.

## Inputs to resolve before affected reviews

- Standalone stack artwork, bridge photo, Wild By Nature tiger preview and orange cable are absent. The screenshots are visual guides only. No standalone Inter file is supplied. The Skills SVG embeds Inter with its license, heading, list and ruler. Avoid duplicate UI and keep editable text independent.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Contact and form use 2400×1440 desktop and 3× mobile images. Their mobile ruler has an All sections control. Reconcile that variant with six destinations. The PNGs say “Send message” while the brief specifies “Open email draft” and copy fallback. The recipient is blank. Do not send messages, claim delivery or expose private data.

Keep credentials, tokens and private contact messages out of this log.
