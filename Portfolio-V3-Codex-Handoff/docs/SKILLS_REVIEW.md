# Skills in practice · Milestone 4A

Owner approved 3B at `a712f4c`. This review covers Skills only. Await explicit visual approval. No 4B work, staging, commit, push or deployment.

[Skills](http://localhost:3000/#skills) · [Projects](http://localhost:3000/?project=inventory-api#projects) · [Experience](http://localhost:3000/#experience) · [Local gallery](../artifacts/review/4a/index.html) · [Mobile](../artifacts/review/4a/final/skills-390x844.png) · [Laptop](../artifacts/review/4a/final/skills-1440x900.png) · [Monitor](../artifacts/review/4a/final/skills-2560x1440.png) · [Full narrow scroll](../artifacts/review/4a/final/skills-320x640-full.png)

## Reference mapping and workflow

Read-only folder `../Reference/Skillset Page/` contains all four inputs. No missing assets.

| File | Application |
| --- | --- |
| `Skills-Monitor-2560x1440.png` | Wide technology and role columns, eight curves, linked panels and existing container cap |
| `Skills-Laptop-1440x900.png` | Two aligned groups, dark request panel, five-stage rail, compact frontend form and shared ruler |
| `Skills-Mobile-390x844.png` | Eyebrows, vertical tracks, compact request and name display, natural scroll |
| `Skills-Flow.svg` | 20-second sequence, tech roles, messages, name, paths and timings |

Read the SVG markup without executing it. No scripts, event handlers, external links or foreign objects were found. Its embedded heading, navigation and two Inter fonts would duplicate the shell. The implementation uses the existing Inter installation and license, live text and inline SVG. The original artwork and license are unchanged. The exact final rows include Python for business logic and HTML + CSS for layout. PostgreSQL appears with the backend. The starter MongoDB, Git and VS Code entries remain editable under `unpublished`.

This local demonstration uses the example PATCH /me and checks the signed-in user as pictured. It has no real endpoint, input, auth implementation or network writes. The illustrated Save label belongs to the diagram. The visitor can pause, resume or replay with pointer, keyboard or touch. Fine-pointer controls appear on hover or focus. Touch controls remain visible. The workflow clock runs only while the section and document are visible. The static transcript conveys both outcomes without repeated live-region announcements. Reduced motion defaults to the saved example and visible explanation, with optional play. Without script the saved example, narrative, rows and links remain available.

- The initial letter A is submitted at 1 s. At 4.1 s validation rejects it with 422. At 5 s React displays the error. There is no write on that path.
- Typing resumes at 7.05 s. The corrected name is submitted at 8.8 s. The retry checks the user and validates, applies changes at 12.1 s, writes at 13.4 s and commits at 14.8 s.
- At 16.2 s the response is 200 OK. At 17.1 s React displays the saved name. Orange signals trace the relevant paths and the loop restarts at 20 s.

## Responsive review

Production Chromium 161.0.8219.4, 100% zoom, DPR 1. CSS pixels rounded for reporting. Full height covers the Skills section and ruler. Gap is measured after scrolling to the end, below the frontend group. [Raw measurements](../artifacts/review/4a/final/measurements.json) record the actual inner dimensions, scale, DPR, element bounds, overflow and active label. All 15 showed /Skills with zero horizontal overflow and no page exceptions.

| Viewport | Full height | Heading | Role | Backend | Ruler | Gap |
| --- | ---: | ---: | ---: | --- | ---: | ---: |
| 320×640 | 829 | 36.4 | 12 | 272×145 | 91 | 16 |
| 390×844 | 844 | 45.7 | 12.1 | 342×145 | 91 | 18 |
| 390×1180 | 1180 | 45.7 | 12.1 | 342×145 | 91 | 106 |
| 390×1360 | 1360 | 45.7 | 12.1 | 342×145 | 91 | 185 |
| 393×877 | 877 | 46.1 | 12.2 | 345×145 | 91 | 51 |
| 412×924 | 924 | 48.2 | 12.8 | 362×150 | 91 | 74 |
| 768×1024 | 1024 | 68 | 15 | 564×176 | 96 | 20 |
| 1024×768 | 768 | 59.7 | 13 | 403×190 | 96 | 74 |
| 1280×720 | 720 | 67.4 | 13 | 504×201 | 96 | 32 |
| 1366×768 | 768 | 72.3 | 13.4 | 537×216 | 98 | 35 |
| 1440×700 | 700 | 64.4 | 13 | 529×192 | 104 | 30 |
| 1440×900 | 900 | 83.8 | 15 | 566×251 | 121 | 42 |
| 1536×730 | 730 | 66.9 | 13 | 549×200 | 111 | 31 |
| 1920×1080 | 1080 | 100.3 | 18.6 | 754×299 | 152 | 50 |
| 2560×1440 | 1440 | 132 | 23.2 | 1004×402 | 192 | 67 |

The first development captures exposed wrapping inside zero-width rail labels. The final rail centers non-wrapping text on each node. Tests measure actual text ranges for line count, overlap and divider clearance. A phone rejection also displays the error beside the invalid value. The 390px panel begins near y=362 as pictured. The laptop panel starts near (786,282). The monitor retains the existing 2240px container limit and uses a 1004px backend panel versus approximately 1012px in the reference. Short laptops tighten type and panel height independently. Tall phones redistribute vertical space. A 320px screen requires natural scrolling. No page scaling or forced fit.

[Native 200% checks](../artifacts/review/4a/zoom/log.json) used Chromium tab zoom. The 1440×900, 1536×730 and 640×1280 windows reflowed to 720×450, 768×365 and 320×640. All three retained /Skills, zero horizontal overflow, 16px rounded final clearance and focused Replay above the ruler by 140, 50 and 378px respectively.

## Verification

| Command or check | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 name and size matches |
| `node --test tools/content.test.mjs` | 14/14 passed, original 12 plus stack mapping and signal ordering |
| `npm run lint` and `npm run typecheck` | Passed, repeated after test locator correction |
| `npm run build` | Next 16.5.3 static generation 6/6, export in out/ |
| Static export inspection | Root contains one Skills section, text equivalents and saved output. Only Cognizant, Wild By Nature and Inventory API study pages exported. No Skills video or standalone SVG copy. |
| `npm run test:e2e -- --workers=1` | 211/211 passed with one worker in 2.3 minutes, no failures or skips |
| `git diff --check` and `git status --short --untracked-files=all` | Clean diff check, 14 modified and five new files, all unstaged. Only line-ending advisories |

The first focused run of navigation, Projects and Skills passed 68/71. Three Play locators also matched Replay by substring. The corrected test requires the exact accessible name. No cases were removed or skipped, no forced clicks and no increased timeouts. Existing tests now expect five live links with Contact unavailable, follow the additional tab stops and scroll to Projects instead of the former document end. The runner emitted a nonblocking terminal color warning.

The 190 retained cases covered Foundation (10), Home (26), navigation (26), About (17), Experience (22), Cognizant (23), Wild By Nature (18), Projects (24) and Inventory API (24). Skills adds 21 cases covering the 15 viewport sizes and six interaction scenarios. These verify direct entry and history, workflow timing and moving signals, keyboard pause and visibility, concurrent media independence, reduced-motion touch and no-script operation.

All six URLs returned HTTP 200 on the development server and the temporary static preview with the expected hydrated current label. See [Skills](http://localhost:3000/#skills), [Experience](http://localhost:3000/#experience), [Projects](http://localhost:3000/?project=inventory-api#projects), [Cognizant](http://localhost:3000/experience/cognizant/), [Wild By Nature](http://localhost:3000/experience/wild-by-nature/) and [Inventory API](http://localhost:3000/projects/inventory-api/). Without JavaScript the existing ruler keeps its initial Home marker while native links still navigate.

## Regression comparisons

Compared 63 PNGs with saved evidence. All 41 study images matched exactly across 13 Cognizant, 13 Wild By Nature and 15 Inventory API views. Six of nine primary Home, About and Experience captures matched exactly. The three 1440×900 differences were confined to ruler labels at y=836–854. All pixels above the ruler matched on those nine views.

Seven of 13 Selected Work comparisons matched exactly on first capture. Differences at 393×877, 412×924 and 1440×900 were one-pixel vertical label shifts. The 1366×768 image had 16 changed marker-edge pixels. At 320×640 the difference was the marker and a one-pixel Contact label shift plus seven pixels on rounded video corners. At 1440×700 only seven corner pixels changed. A repeat eliminated both sets of seven pixels. With the extra section, Projects is no longer the last scroll position. Fractional sticky placement and rasterization affect the ruler, whose implementation is unchanged. All 13 sets of rounded Projects section, heading, video, Expand, summary, study link and ruler bounds matched the 3B measurements. See `geometry.json`.

## Files and recovery

- `AI_HANDOVER.md`
- `DEVELOPMENT_PROGRESS.md`
- `docs/ACCEPTANCE.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN.md`
- `docs/EDIT_CONTENT.md`
- `docs/REFERENCES.md`
- `docs/SKILLS_REVIEW.md`
- `src/components/sections/Skills.module.css`
- `src/components/sections/Skills.tsx`
- `src/components/sections/index.ts`
- `src/components/sections/skillTimeline.ts`
- `src/content/skills.ts`
- `tests/e2e/cognizant.spec.ts`
- `tests/e2e/inventory.spec.ts`
- `tests/e2e/navigation.spec.ts`
- `tests/e2e/projects.spec.ts`
- `tests/e2e/skills.spec.ts`
- `tools/content.test.mjs`

All screenshots and diagnostic data stay in ignored `artifacts/review/4a/`. The local gallery loaded all 36 images in Chromium and all 165 local links resolved. The initial development screenshots document the label issue. The final set uses the static build with the clock advanced to 5.45, 7.57, 13.8 and 17.77 seconds. The narrow scroll capture joins visible regions with one ruler at the end. See `regression.json`, `recheck.json`, `overviews.json`, `export.json`, `localhost.json`, `target-results/`, `full.log` and `full-results/.last-run.json`.

The review used local Chromium and emulated CSS sizes. Physical Realme 11 Pro and MSI Katana GF66 viewport readings were unavailable. No physical hardware, Safari, Firefox or screen-reader validation was performed. Owner visual sign-off remains pending.

Resume by reading both tracking files and checking the working tree and saved results. From the application root use `npm run dev` if localhost port 3000 is idle. Review the gallery and live cycle. Only rerun checks for changes or invalidated evidence. Playwright manages the static preview on port 4173. Wait for approval and separate authorization before Contact.

Recommended commit after approval is `feat(skills): complete milestone-4a responsive technical workflow visualization`.
