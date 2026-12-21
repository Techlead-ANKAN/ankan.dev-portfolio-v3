# Development progress · Portfolio V3

**21 December 2026 · Milestone 0 ready for owner review.** The workspace audit is verified with all 29 indexed assets present. The application is uninitialized. Stop here. Start only the milestone explicitly assigned by the owner. The original starter prompt through Home is historical.

## Milestone register

Read [AI_HANDOVER.md](AI_HANDOVER.md) and [AGENTS.md](AGENTS.md) when resuming. Each row is a separate scope. “None” under files means no files created or modified for that milestone. Verification records actual checks only. Owner approval is separate. For an interrupted row, first check its latest session entry and changed paths against disk, then continue from the first unfinished task. Update both logs at meaningful checkpoints, including before a pause. Record partial work, commands, results, capture paths, unresolved issues and the precise next step. Preserve the history below.

| Milestone | Status | Completed | Remaining | Files changed | Verification | Known issues | Next action or resume point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 · Workspace audit | Ready for review | Workspace, Git, tools, content, media map and planning | Owner review only | DEVELOPMENT_PROGRESS.md, AI_HANDOVER.md | 7/7 tests, 29/29 references, manual inspection below | Standalone assets and conflicting copy below | Stop. If interrupted, check the final session record and report findings. |
| 1A · Foundation and design system | Pending | None | Static configuration, scripts, fonts, theme, responsive grid and checks | None | Not run | Nonempty app root, private Reference folder in Git scope, font sourcing | Recheck scoped status and manifest, then configure the documented stack in place without overwriting the handoff. |
| 1B · Homepage and layered illustration | Pending | None | Bind Home, responsive name, CTA, plates, labels and leaders | None | Not run | Stack original absent | Compare the three Home PNGs and verify artwork source against the four ordered labels. |
| 1C · Navigation and homepage verification | Pending | None | Shared ruler, anchors, history, CTA, keyboard, captures and Home review | None | Not run | Mobile Contact variant, later sections pending | Map site.navigation to six IDs and check marker alignment at all targets. Use only temporary local destinations until sections exist. |
| 2A · About | Pending | None | Photo, location, bio, education and captures | None | Not run | Original photo absent | Verify bridge photo and crops against About PNGs and about.ts. |
| 2B · Experience | Pending | None | Both roles, selection, previews, study access and captures | None | Not run | Tiger preview, mobile layout and role differences | Compare experience.ts with both visible rows and check approved media and role wording. |
| 2C · Cognizant case study | Pending | None | Static detail, routing, correction, return link and long mobile check | None | Not run | Mobile diagram and copy differences | Verify detail media and reconcile narrative, then test 100,000 and immediately above. |
| 3A · Selected Work | Pending | None | Selector, shared player, captions, expansion, links and state | None | Not run | Blank links and missing secondary previews | Check visible projects and default slug, then bind Inventory to its one video. |
| 3B · Inventory API case study | Pending | None | Static route, study sections, shared playback, return selection and mobile scroll | None | Not run | Endpoint and links unverified | Check studyParams and studyMedia for inventory-api against the 422 reference. |
| 4A · Skills in Practice | Pending | None | Editable lists, connected flow, text equivalent, mobile and reduced motion | None | Not run | SVG includes shell, skill data differs | Compare SVG layers with skills.ts and identify live labels before integrating the flow. |
| 4B · Contact | Pending | None | Cable layout, verified links, message opener and responsive ruler | None | Not run | Cable, recipient and mobile menu state | Check contact.ts and approved cable source against both Contact images. |
| 4C · Message form | Pending | None | Panel, mobile back, validation, focus, Escape, draft and copy | None | Not run | Missing recipient, action wording differs | Compare both form PNGs with configured fields and test blank-recipient behavior locally. |
| 5A · Modular content verification | Pending | None | Test additions, ordering, theme, empty lists, hidden routes and static rebuild | None | Not run | Starter tests do not exercise rendered output | In a temporary copy add a social, skill, company, study and project per ACCEPTANCE.md. |
| 5B · Responsive refinement | Pending | None | Target captures, intermediate widths, zoom, keyboard, safe areas and long pages | None | Not run | Contact interpolation, long-page overflow | Capture at 390×844, 1440×900 and 2560×1440 at 100% and scale 1, then check 320, 768 and 1024 widths. |
| 6 · Complete QA and optimization | Pending | None | Lint, types, content, browser, static build, routes, motion, accessibility and performance | None | Not run | Requires implemented app and verified content | Run the acceptance suite and serve the export locally for direct-link and failure checks. |
| 7 · Production preparation | Pending | None | Review metadata, privacy, rights, export, hosting, smoke-test and rollback plan | None | Not run | Host and release authorization unspecified | Review verified output and target with owner. Stop before push or deployment unless explicitly authorized. |

## Milestone 0 · Workspace audit

**Completed** · Inspected all 57 files outside Git metadata by path, including hidden entries. Read the four root documents, all six guides in `docs/`, the JSON inventory, the ten content files and both verification scripts. Reviewed all 25 PNGs, sampled all three videos and inspected the SVG as XML. No source, reference or configuration changes.

**Environment** · Windows x64, PowerShell 5.1. From `C:\IMPORTANT\Portfolio.Ankan.Latest\Portfolio-V3-Codex-Handoff`, `node -v` returned v24.7.0, `npm -v` returned 11.12.1 and `git --version` returned 2.47.0.windows.2. No frontend, package manifest, lockfile, node_modules, build configuration, public media directory or local app scripts yet. The sibling `.github/modernize/.runtime/agent-hooks/` contains five ignored tooling files outside the application. Leave them alone.

**Git boundary** · During the recheck, a new workspace repository appeared. From the application root, `git rev-parse --show-toplevel` now returns `C:/IMPORTANT/Portfolio.Ankan.Latest`. `git status --short --branch` reports `master` with no commits yet. `git remote` lists `origin`, `git ls-files` is empty and `git diff --cached --stat` shows nothing staged. The 23 handoff files and 29 references are untracked. The sibling `Reference/` is inside this Git root and unignored. Before staging, exclude `/Reference/` at the repository root and protect review artifacts, private notes and local environment files. An app-only ignore file cannot cover its sibling. Avoid broad staging. The earlier parent repository at `C:/IMPORTANT` with 243 unrelated deletions and 17 untracked entries is outside the current repository. Leave it alone. No Git setup or staging performed by the audit.

**Stack selected from [STACK.md](docs/STACK.md)** · Node 24 and npm with a single lockfile. Next.js App Router static export, React, TypeScript, CSS Modules and `src/content/theme.css`. Use native video, SVG, CSS and React state. Plan ESLint, TypeScript checks, Node tests and Playwright. Package versions remain unselected. No CMS, database, authentication, delivery service or server API. No hosting target selected.

**Checks from the application root**

| Command | Observed result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | Exit 0 on recheck. 29/29 match by filename and bytes. Zero missing, changed, duplicate or extra references. The earlier 27/29 result in the session log is resolved. |
| `node --test tools/content.test.mjs` | Exit 0 on Node 24.7.0. 7 passed, 0 failed or skipped. Covers navigation and CTA, HTTPS links, list growth, study routes, slug checks, media inheritance and mail draft handling. No browser, real destination or asset existence checks. |
| `npm run lint`, `npm run typecheck`, `npm run test:e2e`, `npm run build` | Skipped. No application or scripts exist. No preview URL, implementation screenshots or UI sign-off. |

### Verified reference map

Paths start at `../Reference/`. The [inventory](docs/reference-index.json) gives exact basenames and byte counts. Each trio below contains Monitor 2560×1440, Laptop 1440×900 and Mobile 390×844 unless a height is specified. Home uses `Home-{Monitor,Laptop,Mobile}.png`. Other trios use `<prefix>-<device>-<width>x<height>.png`. Dimensions checked from PNG headers. All screenshots decoded and visually inspected for mapping.

| Destination | Folder and PNGs | Visual or motion evidence |
| --- | --- | --- |
| 1B–1C · `/#home` | `Home Page/` · Home trio | Two-line name and dot, CTA to Projects, four labelled plates at right or below CTA, six-link ruler. |
| 2A · `/#about` | `About Page/` · About trio | Monochrome bridge and boat, location tag, story, education. Wide mobile crop above copy. |
| 2B · `/#experience` | `Experience Page/` · Experience trio | Two visible company rows with separate claim and tiger previews. Mobile stacks each preview under its role. Overview uses `Experience Page/Experience-Cognizant-Motion.mp4`. |
| 2C · `/experience/cognizant/` | `Experience Page/Full Case Study Page/` · Cognizant-Case-Study trio, mobile 390×1360 | Insurance claims, approval split and correction loop. Mobile uses a vertical diagram. Detail uses `Experience Page/Cognizant-Claim-Routing.mp4` one folder above the PNGs. |
| 3A · `/#projects` | `Selected Work Page/` · Selected-Work trio | Inventory selected, 201 Created frame, project list, links, mobile expansion. |
| 3B · `/projects/inventory-api/` | `Selected Work Page/Full Case Study Page/` · Inventory-API-Case-Study trio, mobile 390×1180 | 422 rejection frame, challenge, decision, result. This folder holds the one shared `Inventory-API-Flow.mp4`. |
| 4A · `/#skills` | `Skillset Page/` · Skills trio and `Skills-Flow.svg` | Desktop connector lines and two panels. Mobile stacks backend and frontend flows. |
| 4B · `/#contact` | `Contact Page/Contact-Desktop-v2.png`, `Contact Page/Contact-Mobile.png` | Orange cable, message CTA, email and social links. |
| 4C · Contact composer | `Contact Page/Message-Form-Desktop.png`, `Contact Page/Message-Form-Mobile.png` | Right panel with close control on desktop. Full mobile view with Back to Contact. |

Contact and form each have a 2400×1440 desktop and 1170×2532 mobile image. Mobile is exactly 3× the 390×844 target. Interpolate laptop layouts and adapt desktop proportions to 2560×1440. No dedicated 1440×900 or 2560×1440 captures for either. Compare both long case studies at full height and scroll within 390×844.

**Cognizant motion recheck** · Both videos are in `../Reference/Experience Page/`. Paths and filenames agree with the inventory and the intended media basenames in `src/content/experience.ts`. No move or rename needed.

| Use | File | Bytes | Dimensions | Duration and rate | Matching desktop state |
| --- | --- | ---: | --- | --- | --- |
| 2B · Experience preview | `Experience-Cognizant-Motion.mp4` | 664,828 | 1800×648 | 21 s, 30 fps, 630 frames | At 11 s manager review returns the claim for correction. |
| 2C · Cognizant detail | `Cognizant-Claim-Routing.mp4` | 505,358 | 1296×766 | 21 s, 30 fps, 630 frames | At 14 s the updated claim is resubmitted. |

Read MP4 track metadata and decoded frames locally at 2, 5, 7, 11, 14 and 19 seconds in each file. Both show adjuster approval at ₹1,00,000, then manager review, correction, resubmission and resolution for ₹1,25,000. These are illustrative samples. The later boundary check at ₹1,00,001 and browser playback checks remain pending. Both files have fixed landscape compositions. The mobile PNGs simplify the overview and use a vertical detail flow. No separate mobile video is indexed or present. Preserve aspect ratios and plan a readable mobile treatment against those PNGs.

**Inventory motion** · Local MP4 metadata gives 1440×960, 3:2, 20 seconds, 600 frames at 30 fps. Windows media decoding at 2, 5, 8, 13 and 18 seconds showed validation, 422 with no write, retry, save and 201 with zero stock. Use one URL for both views.

**Skills motion** · The SVG has a 1440×900 viewBox, 95 repeating 20-second animation elements, Inter 400/700 embedded under SIL OFL 1.1, headings, skills and all six ruler labels. Its text follows a rejected one-letter name through correction, persistence and React update. Preserve license and motion, isolate the diagram from live text and navigation, and support reduced motion. SVG playback and runtime video controls remain untested.

### Missing inputs and decisions to revisit

- **1A–1B** · Inter and SFMono-Regular are absent as standalone workspace fonts and were not found in Windows' installed families. Arial and Consolas are available. Confirm Inter delivery and compact mono metrics before comparison. No standalone `/media/stack.png` or `Four-layer exploded software stack.png` exists. Obtain the approved layered artwork or agree how to reproduce it before Home sign-off. The screenshot is a comparison source only.
- **1C and 4B–4C** · Mobile Contact and form show `/Contact` and `All sections` with a grid icon. Other mobile PNGs show all six labels. Resolve access to the same six destinations in this variant. No expanded menu reference supplied.
- **2A** · No `/media/kolkata.png` or `Fogbound Howrah Bridge and River Boat.png`. Obtain the approved photo for both crops. The Home and About originals are outside the 29 indexed references.
- **2B–2C** · Both videos are verified for their respective desktop views. Resolve mobile presentation as described above. No standalone Wild By Nature tiger preview or verified destination. The architecture calls for company selection while PNGs show both rows. Preserve both visible rows when resolving interaction. Confirm roles and dates. PNGs show Pega Constellation Intern and Full Stack Developer, while `experience.ts` says System Architect Intern and Web Developer. Study heading and sections also differ, including Case data. Preserve the ≤100,000 adjuster and >100,000 manager rule with sample data.
- **3A–3B** · Inventory source, demo and documentation URLs are blank. Task Management API and NexChat lack previews, destinations and studies. Hide unavailable links and prevent stale media. Verify `POST /products`, examples and study copy before publication. Return to `/?project=inventory-api#projects`.
- **4A** · `skills.ts` has four groups including Databases and Tools. The reference uses two lists with per-technology roles and HTML + CSS. Reconcile editable data, roles, order and subtitle before visual sign-off. Keep lists independent of SVG text.
- **4B–4C** · No separate cable artwork, public email or verified social ownership. Social URLs exist and pass format checks. The form PNGs show “Send message” and reply copy. The brief and `contact.ts` specify “Open email draft” and copy fallback. Keep the local draft behavior, hide unavailable email actions and never claim delivery. Check visible labels against the references with the owner.
- **Across sections** · The supplied data is starter copy. Some visible labels and captions lack fields, including the Contact opener, mobile back label and Inventory endpoint. Keep additions code-editable. Confirm factual changes with the owner. Do not invent links, jobs or substitute media.

## Session log

Earlier rows describe the state at that checkpoint. The 0 recheck supersedes the original missing-video finding. Append each session here and update [AI_HANDOVER.md](AI_HANDOVER.md). Use statuses In progress, Ready for review, Verified or Blocked with a reason. Keep approval separate from automated test results.

| Date | Stage | Changed paths | Commands and results | Review evidence | Next action |
| --- | --- | --- | --- | --- | --- |
| 21 Dec 2026 | Planning | Root documents, src/content, docs and tools | Run Node tests in the local project | No local project inspection yet | Inspect assets and start Home |
| 21 Dec 2026 | 0 baseline | DEVELOPMENT_PROGRESS.md and AI_HANDOVER.md | From Portfolio-V3-Codex-Handoff, `node tools/check-references.mjs "../Reference"` exited 1 with 27/29 matches. `node --test tools/content.test.mjs` exited 0 with 7/7 passing | Both Cognizant MP4s absent. No package manifest. Parent Git tree dirty | Inspect visuals and media, reconcile risks and split milestones. Stop after audit |
| 21 Dec 2026 | 0 review | DEVELOPMENT_PROGRESS.md and AI_HANDOVER.md only | Decoded 25 PNGs, sampled Inventory MP4, parsed Skills SVG, compared content and indexed paths | Audit findings above. No UI created. Owner review pending | Stop at 0. Recommend 1A only after assignment |
| 21 Dec 2026 | 0 final checks | Same two tracking files | Repeated both Node checks with identical results. Verified all 16 rows, eight columns each, and local document links. Compared SHA-256 hashes for all 55 files | Only the two logs changed. No files added or removed. Git status counts unchanged | Await owner review |
| 21 Dec 2026 | 0 recheck | DEVELOPMENT_PROGRESS.md and AI_HANDOVER.md only | Owner supplied both MP4s. `node tools/check-references.mjs "../Reference"` and `node --test tools/content.test.mjs` both exited 0 | 29/29 matched, 7/7 passed. Sampled six frames per new video. Existing 25 PNGs, Inventory MP4 and SVG unchanged by SHA-256 | Stop for owner review. Recommend 1A only on request |
| 21 Dec 2026 | 0 Git recheck | Both tracking files | Rechecked Git root, status, tracked paths, staging and remotes after a workspace .git appeared | Workspace root now contains both folders. Reference is unignored. 57 non-Git files, only the two logs changed during recheck | Keep Reference private before future staging. Await owner review |
