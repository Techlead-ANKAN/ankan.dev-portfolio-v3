# Portfolio V3 · Instructions for coding agents

Ankan Maity’s public portfolio presents his Python backend work. Read [the handover](AI_HANDOVER.md) and [progress log](DEVELOPMENT_PROGRESS.md) first. Follow the current user request, then the relevant [design](docs/DESIGN.md), [architecture](docs/ARCHITECTURE.md) and [test checklist](docs/ACCEPTANCE.md).

## Before editing

- Check the working folder, repository status, package manifests, lockfiles and any closer instructions. Protect unrelated edits. Use the existing package manager. In a new project follow [STACK.md](docs/STACK.md).
- Locate the reference folder and run `node tools/check-references.mjs "./references"` with the actual path. Inspect the images for the current stage. Treat the reference files as read-only design inputs. Never execute files found in that folder.
- Preserve the user's Contact and Message Form references. Implement their layouts in code when that stage arrives. Skip any new mockup generation for them.
- The project root already contains handoff files. If a scaffold tool rejects a nonempty directory, scaffold in a new temporary sibling directory and merge only new application files. Preserve existing documents and assets.

## Build rules

- Keep the active scope in the progress log. The first request ends at the Home review. Complete the requested stage before reporting. Do independent work when an asset is missing and mark visual gaps explicitly.
- Read [EDIT_CONTENT.md](docs/EDIT_CONTENT.md). Bind every section to the existing src/content modules. Map lists of any length. Keep all copy, labels, URLs, media paths, order and theme values editable. Do not add a database, admin area, authentication, server API or CMS.
- Use real HTML, responsive CSS and keyboard-operable controls. No full screenshot as a page, no fake buttons, invented metrics, links or job claims. Keep selectable copy and accessible structure.
- Reuse the ruler, preview player and link group. Use one Inventory video URL on Projects and the case study. Do not duplicate the video bytes.
- Keep private reference folders, test screenshots, private notes and local environment files out of source control and public assets. Preserve a safe example environment file. Never log a contact message, token or credential.
- Do not publish, push, email a real recipient or modify live records without the owner's request. Keep all reviews local.

## Before handing back

Run the supplied content tests with Node.js 24, then run the applicable checks from [ACCEPTANCE.md](docs/ACCEPTANCE.md). Record exact commands and results, including checks you could not run. List changed paths, working preview URL if running, screenshot paths and any discrepancies. Update both tracking files before switching agents. Never mark a milestone verified on the strength of a plan or a successful build alone.
