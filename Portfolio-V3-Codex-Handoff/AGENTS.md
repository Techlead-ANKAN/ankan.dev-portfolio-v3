# Portfolio V3 · Instructions for coding agents

Ankan Maity’s public portfolio presents his Python backend work. Read [the handover](AI_HANDOVER.md) and [progress log](DEVELOPMENT_PROGRESS.md) first. Follow the current user request, then the relevant [design](docs/DESIGN.md), [architecture](docs/ARCHITECTURE.md) and [test checklist](docs/ACCEPTANCE.md).

## Before editing

- Check the working folder, repository status, package manifests, lockfiles and any closer instructions. Protect unrelated edits. Use the existing package manager. In a new project follow [STACK.md](docs/STACK.md).
- Locate the reference folder and run `node tools/check-references.mjs "../Reference"` with the actual path. Inspect the images for the current stage. Treat the reference files as read-only design inputs. Never execute files found in that folder.
- Preserve the user's Contact and Message Form references. Implement their layouts in code when that stage arrives. Skip any new mockup generation for them.
- The project root already contains handoff files. If a scaffold tool rejects a nonempty directory, scaffold in a new temporary sibling directory and merge only new application files. Preserve existing documents and assets.

## Required responsive review from 2B.1 onward

Treat larger screens as extra layout capacity. Bound type, gaps and media independently by purpose on every new page or content edit. Measure the usable CSS viewport at normal zoom and check what readers can see before scrolling. Preserve approved phone compositions with before/after comparisons. For blog edits, follow the [editorial layout checks](docs/DESIGN.md#editorial-layout-checks) and verify real entries alongside isolated fixtures.

Before implementing **any** future section or case study, read and apply [the responsive rules](docs/DESIGN.md#responsive-rules) and [the review gate](docs/ACCEPTANCE.md#responsive-review-gate). Keep the milestone order 2B → 2B.1 → 2C. Wait for explicit owner approval between milestones.

- Calibrate phone, tablet, laptop, short desktop and monitor separately at normal zoom. Use bounded type, media and gaps, the actual usable height and safe areas. Preserve working compositions, contrast, readable labels, touch targets, keyboard focus, scroll and fragment access. No global scaling or clipping to fit. Record measurements and owner rationale for deviations.
- Preserve independent accessible media controls and reduced motion. Both Experience overviews run together while the section and page are visible. Never gate one by employer selection or its own intersection.
- Capture primary before/after views and full scroll evidence. Inspect the expanded viewport matrix, zoom and regressions for every milestone. Update both logs after each stage with files, results, open issues and the exact resume action. Automated passes always require a separate visual review by the owner.

## Build rules

- Keep the active scope in the progress log. The first request ends at the Home review. Complete the requested stage before reporting. Do independent work when an asset is missing and mark visual gaps explicitly.
- Read [EDIT_CONTENT.md](docs/EDIT_CONTENT.md). Bind every section to the existing src/content modules. Map lists of any length. Keep all copy, labels, URLs, media paths, order and theme values editable. Do not add a database, admin area, authentication, server API or CMS.
- Use real HTML, responsive CSS and keyboard-operable controls. No full screenshot as a page, no fake buttons, invented metrics, links or job claims. Keep selectable copy and accessible structure.
- Reuse the ruler, preview player and link group. Use one Inventory video URL on Projects and the case study. Do not duplicate the video bytes.
- Keep private reference folders, test screenshots, private notes and local environment files out of source control and public assets. Preserve a safe example environment file. Never log a contact message, token or credential.
- Do not publish, push, email a real recipient or modify live records without the owner's request. Keep all reviews local.

## Before handing back

Run the supplied content tests with Node.js 24, then run the applicable checks from [ACCEPTANCE.md](docs/ACCEPTANCE.md). Record exact commands and results, including checks you could not run. List changed paths, working preview URL if running, screenshot paths and any discrepancies. Update both tracking files before switching agents. Never mark a milestone verified on the strength of a plan or a successful build alone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
