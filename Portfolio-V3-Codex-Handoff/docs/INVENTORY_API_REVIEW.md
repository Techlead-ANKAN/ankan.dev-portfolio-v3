# Inventory API · Milestone 3B engineering review

22 December 2026 · Engineering verified · Awaiting owner visual approval

[Open the study](http://localhost:3000/projects/inventory-api/) · [Return to Inventory API](http://localhost:3000/?project=inventory-api#projects) · [Local gallery](../artifacts/review/3b/index.html) · [Full phone scroll](../artifacts/review/3b/final/inventory-390x844-full.png) · [Laptop](../artifacts/review/3b/final/inventory-1440x900.png) · [Monitor](../artifacts/review/3b/final/inventory-2560x1440.png)

## Implementation

- Began with a clean working tree on `master` at `d08c099` in `C:/IMPORTANT/Portfolio.Ankan.Latest`. The owner approved 3A. The committed baseline includes Wild By Nature and 166 browser cases. This scope adds one project detail. No 4A work, dependencies or new video files.
- The App Router builds `out/projects/inventory-api/index.html` from editable [project content](../src/content/projects.ts). Metadata, the generated parameter, the visible study action and the route lookup use the same publication rules. No project index or other project study was generated. Unknown, Task Management API and NexChat study requests returned 404.
- Selected Work shows **View case study** only when the selected project has a public study. The new action is on the right beside Expand on wide screens and below the stack on phones. The detail marks Projects active. Both return anchors restore the Inventory query and Projects fragment. A native link restores section focus, then Tab reaches the selected project. With scripting, unrelated parameters survive the round trip. Static reading, poster, return and entry links work without script.
- Shared components provide the study back link, notes, optional destinations, playback, visibility and expansion. The player keeps the same video element and playback clock during expansion. Independent documents have independent playback state. A detail-only control strip keeps labels clear. Hover or keyboard focus reveals the controls on desktop. Paused, reduced-motion and touch states expose the controls directly. Escape and Close restore focus.

## Reference comparison and evidence limits

Reviewed all three indexed detail PNGs in the private sibling folder. No reference image is part of the site. The 20-second 1440×960 diagram is contained at 3:2. The existing MP4 in `public/media/`, the source and the single exported runtime copy match SHA-256 `537AB37AF298D6F7DC34D2CA276C1D174A01A5CB8D65C3DA2B42E723E2528540` (678,194 bytes). The overview and detail use the same URL and WebP fallback.

The supplied example shows zero price rejected with 422 before writing at about 4 seconds. It corrects the price to ₹24,000 while stock stays zero, shows validation and saving, then displays 201 at 17.5 seconds. These observations describe the supplied clip. No API source or running backend was supplied to verify the actual endpoint, validation code or database transactions independently. The mobile label reads “API request” instead of repeating the path embedded in the graphic. The result copy avoids asserting a returned ID.

The three external destinations are blank. Their row and separator are omitted. All eight combinations were tested with local fixtures that render the actual links component. No external requests or placeholder destinations were added to the portfolio. Missing links move the mobile frame about 43px above the reference. The final phone page retains the reference height. On the laptop the diagram starts at approximately (644, 104) and measures 708×472. At monitor size the width is bounded by available height to preserve ruler space. The first pass exposed tight spacing beside Expand and too much scroll on some wide views. Adjustments focused on the control gap, media bounds, note wrapping and section spacing.

## Measurements

Production Chromium 161.0.8219.4 at 100%, DPR 1. CSS pixels. Gap is from the lowest note to the top of the ruler after scrolling. No horizontal overflow or page exceptions in the 15 measurements. All eight desktop and laptop views fit in one viewport. Tall mobile content scrolls naturally.

| Viewport | Full height | Heading | Diagram | Ruler | Final gap |
| --- | ---: | ---: | ---: | ---: | ---: |
| 320×640 | 1146 | 43.7 | 272×181.3 | 91 | 28 |
| 390×844 | 1180 | 54.9 | 342×228 | 91 | 28 |
| 390×1180 | 1180 | 54.9 | 342×228 | 91 | 28.4 |
| 390×1360 | 1360 | 54.9 | 342×228 | 91 | 208.4 |
| 393×877 | 1185 | 55.4 | 344.9×229.9 | 91 | 27.5 |
| 412×924 | 1219 | 58 | 361.5×241 | 91 | 27.9 |
| 768×1024 | 1381 | 76 | 564×376 | 96 | 27.7 |
| 1024×768 | 768 | 54 | 504.2×336.1 | 96 | 40.3 |
| 1280×720 | 720 | 67.4 | 524.2×349.4 | 96 | 30.7 |
| 1366×768 | 768 | 72 | 562.5×375 | 98.3 | 34.5 |
| 1440×700 | 700 | 65 | 500.9×333.9 | 103.7 | 27.8 |
| 1440×900 | 900 | 75.8 | 707.8×471.9 | 121.3 | 38.7 |
| 1536×730 | 730 | 67.5 | 520.3×346.9 | 110.6 | 30.1 |
| 1920×1080 | 1080 | 101 | 867.9×578.6 | 151.7 | 45.2 |
| 2560×1440 | 1440 | 134.4 | 1166.9×777.9 | 192 | 71.9 |

Native 200% Chromium zoom produced 720×450, 768×365 and 320×640 at DPR 2. All three retained the Projects marker, zero horizontal overflow and at least 26px final clearance. Safe-area tests emulated 32px top and 34px bottom in a touch context. Physical devices, screen readers, Firefox and Safari remain unverified. Realme 11 Pro and MSI Katana GF66 dimensions were not supplied, so the 393×877 and short laptop views are approximations.

### Playback clock

Measured seconds before, during and after expansion, then immediately after pausing and 250ms later.

| View | Before | Expanded | Collapsed | Paused | Later |
| --- | ---: | ---: | ---: | ---: | ---: |
| 390×844 | 0.333 | 0.708 | 1.034 | 1.063 | 1.063 |
| 1440×900 | 0.340 | 0.697 | 1.019 | 1.034 | 1.034 |
| 2560×1440 | 0.327 | 0.672 | 0.997 | 1.009 | 1.009 |

Verified muted inline playback, loop boundary, pause persistence, offscreen suspension, simulated document visibility, reduced-motion opt-in, autoplay rejection, load failure, replay and touch expansion. The two Experience previews still play concurrently. All 26 comparison pairs for the Experience studies matched exactly. All nine primary Home, About and Experience test screenshots matched their previous file bytes. Across the 13 Selected Work overview measurements, frame dimensions stayed within rounding of 3A. The 1440×700 and 1536×730 frames shifted up approximately 3–4px to accommodate the action and caption.

## Checks and diagnostics

Node 24.7.0, Next.js 16.5.3, existing npm lockfile. Commands ran from the application root.

| Command | Final result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 filenames and sizes |
| `node --test tools/content.test.mjs` | 12/12 passed, including all 11 earlier cases |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed, 6/6 static generation including both Experience studies and Inventory |
| `npm run test:e2e -- --workers=1` | 190/190 passed in 2.0 minutes, zero failures or skips |
| `git diff --check` | Passed |
| `git status --short --untracked-files=all` | 19 modified, 7 untracked, nothing staged |

The browser total includes 10 foundation, 26 Home, 26 navigation, 17 About, 22 Experience, 23 Cognizant, 18 Wild By Nature, 24 Selected Work and 24 Inventory cases. The old draft assertion was updated to require a 200 for Inventory and 404s for the two unavailable projects and unknown paths.

The first build flagged a CSS Modules selector without a local class. It was scoped to the player. The first focused run passed 21/23. Replay remained visible without scripting, and simulated autoplay rejection prevented the network error fixture from exercising a real media request. Hid Replay without scripting and split the independent failure cases. All three affected cases passed three consecutive repetitions (9/9) before the complete run. No timeouts were raised. The runner emitted a nonblocking console color warning.

The existing development server on port 3000 returned 200 for the study and [Selected Work](http://localhost:3000/#projects). Also checked [Task Management API](http://localhost:3000/?project=task-management-api#projects), [NexChat](http://localhost:3000/?project=nexchat#projects), [Cognizant](http://localhost:3000/experience/cognizant/), [Wild By Nature](http://localhost:3000/experience/wild-by-nature/), [Home](http://localhost:3000/#home), [About](http://localhost:3000/#about) and [Experience](http://localhost:3000/#experience). Playwright used a temporary static server on 127.0.0.1 port 4173.

## Local review and recovery

Under ignored `artifacts/review/3b/` the gallery loads 35 images with 94 verified local file links. See `first/`, `refined/`, `final/`, `zoom/`, `playback.json`, `localhost.json`, `regression.json`, `target-results/` for initial traces, `retest.log`, `full.log`, `full-results/.last-run.json` and `resume-*.log`. Full scroll screenshots join successive visible regions with the ruler at the end. Earlier evidence is preserved.

## Working tree

Modified paths relative to the application root

- `AI_HANDOVER.md`
- `DEVELOPMENT_PROGRESS.md`
- `docs/ARCHITECTURE.md`
- `docs/EDIT_CONTENT.md`
- `docs/REFERENCES.md`
- `src/components/CaseStudy.tsx`
- `src/components/PreviewPlayer.module.css`
- `src/components/ProjectPreview.module.css`
- `src/components/ProjectPreview.tsx`
- `src/components/ProjectSelector.tsx`
- `src/components/SectionRuler.tsx`
- `src/components/sections/SelectedWork.module.css`
- `src/components/sections/SelectedWork.tsx`
- `src/components/usePageSearch.ts`
- `src/content/projects.ts`
- `src/content/selectors.ts`
- `src/content/types.ts`
- `tests/e2e/projects.spec.ts`
- `tools/content.test.mjs`

New untracked paths

- `docs/INVENTORY_API_REVIEW.md`
- `src/app/projects/[slug]/page.tsx`
- `src/components/ProjectLinks.tsx`
- `src/components/ProjectStudy.module.css`
- `src/components/ProjectStudy.tsx`
- `src/components/StudyBack.tsx`
- `tests/e2e/inventory.spec.ts`

Suggested Conventional Commit is `feat(projects): add responsive Inventory API case study and return navigation`.

Nothing staged, committed, pushed or deployed. Wait for manual visual approval of 3B.
