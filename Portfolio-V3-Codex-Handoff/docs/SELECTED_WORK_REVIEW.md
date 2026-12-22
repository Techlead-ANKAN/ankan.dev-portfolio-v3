# Selected Work · Milestone 3A engineering review

22 December 2026 · Engineering verification passed · Owner visual approval pending

[Local screenshot gallery](../artifacts/review/3a/index.html) · [Phone](../artifacts/review/3a/final/projects-390x844.png) · [Laptop](../artifacts/review/3a/final/projects-1440x900.png) · [Monitor](../artifacts/review/3a/final/projects-2560x1440.png) · [Full 320px scroll](../artifacts/review/3a/final/projects-320x640-full.png)

## Local review

Chromium opened [Selected Work](http://localhost:3000/#projects), [Inventory API](http://localhost:3000/?project=inventory-api#projects), [Task Management API](http://localhost:3000/?project=task-management-api#projects) and [NexChat](http://localhost:3000/?project=nexchat#projects). All four returned HTTP 200 with the expected selection. [Home](http://localhost:3000/#home), [About](http://localhost:3000/#about), [Experience](http://localhost:3000/#experience) and [Cognizant](http://localhost:3000/experience/cognizant/) showed the correct marker. No page exceptions in this check. See `localhost.json`. Port 3000 is the existing development server. Playwright used a separate temporary static server on 127.0.0.1 port 4173.

## Implementation and content decisions

- The Home action and fourth ruler position reach Projects, including from Cognizant. Skills and Contact stay unavailable. The shared section registry, font files, theme, About placeholder and independent Experience previews remain in place.
- The server filters visible projects and passes overview fields and validated links only. The selected visible slug takes priority, followed by the visible default and first visible entry. An empty collection has its own message. Without JavaScript, visible summaries, stacks and descriptions are readable. See [editing instructions](EDIT_CONTENT.md).
- A vertical tab list supports arrows, Home, End, touch and pointer. Selection updates the panel and query together. Refresh, Back and Forward restore selection. Unrelated parameters survive on the main page. Scrolling changes the marker without adding history.
- Inventory uses the single 678,194-byte MP4 under `/media/Inventory-API-Flow.mp4`. The read-only source, public file and exported copy have SHA-256 `537AB37AF298D6F7DC34D2CA276C1D174A01A5CB8D65C3DA2B42E723E2528540`. The 20-second 1440×960 clip stays intact. The accessible description covers a zero price rejected with 422 before writing, then a positive price and zero stock accepted with 201. The poster and visual comparisons use 17.5s. The original graphic shows POST /products. No independent endpoint implementation was supplied to validate that path, so no new endpoint claim was added.
- The same video remains mounted through expansion. The dialog contains focus, locks background scroll and restores focus on Close or Escape. Desktop playback measured 0.276s before expansion, 0.663s expanded and 1.038s after collapse. Pause held at 1.062s over 300ms. Tests also cover phone expansion, paused state, replay, rapid selection changes, simulated document visibility, offscreen suspension, blocked autoplay, media failure, reduced motion and no Inventory request on initial Home.
- No verified Source code, Live demo or Documentation URLs are present. The real UI omits them. Fixtures passed all eight combinations and invalid URL checks. The endpoint destinations themselves were not tested. Inventory is unpublished and the project study route returns 404. `studyMedia` still inherits the overview video. Wild By Nature detail stays unpublished.
- Task Management API and NexChat have no supplied previews. Their text-only views show the corresponding title, summary and stack with no inherited media, actions or links.

## Visual review

Compared the three approved PNGs with the exported page. The left selector and dark 3:2 preview share the wide composition. Mobile stacks the preview below the list. Refinements corrected the selected arrow, text-only stack alignment, type, media position and expanded controls. The modal controls sit above the image to keep the 201 result visible. On wide screens the diagram displays the stack and its accessible text remains available. Mobile also shows the editable stack beneath the caption. The missing reference links and study action are omitted. The wide layout uses the summary and Expand on that line.

The following are measurements from `final/measurements.json` at 100% zoom, DPR 1. Sizes and clearances are CSS pixels, rounded except for the title. The gap is measured after any natural scrolling. All 13 views showed the Projects marker, no page errors and zero horizontal overflow. Only 320×640 required vertical scrolling, reaching a total of 750px including the ruler. The 390×844 view fits without stitching.

| Viewport | Title | Preview | Gap above ruler |
| --- | ---: | ---: | ---: |
| 320×640 | 39.5 | 272×181 | 25 |
| 390×844 | 49.5 | 342×228 | 94 |
| 393×877 | 49.9 | 345×230 | 123 |
| 412×924 | 52.3 | 362×241 | 150 |
| 768×1024 | 72 | 564×376 | 55 |
| 1024×768 | 61.4 | 547×365 | 112 |
| 1280×720 | 71.8 | 683×455 | 62 |
| 1366×768 | 77 | 729×486 | 67 |
| 1440×700 | 68.6 | 653×435 | 58 |
| 1440×900 | 86.2 | 769×512 | 88 |
| 1536×730 | 71.2 | 678×452 | 60 |
| 1920×1080 | 106.8 | 1016×677 | 92 |
| 2560×1440 | 140 | 1362×908 | 140 |

Native 200% Chromium zoom records show effective viewports of 720×450, 768×365 and 320×640 at DPR 2. Gaps were 35, 35 and 25px with no horizontal overflow. Touch and 32px top / 34px bottom safe areas were emulated. These checks cover Chromium, including simulated phones. Physical devices, Safari and Firefox remain unverified.

Recounted all 49 saved screenshot pairs from decoded RGB pixels against the approved 2C baseline. All 13 Cognizant views and 29 of 36 overview views were identical. At 320×640 the Home, About and Experience differences were confined to the ruler (1,015, 1,820 and 1,859 pixels). At 1920×1080 only marker edges differed (22, 20 and 17 pixels). Experience at 1366×768 differed in three pixels with maximum channel change 3/255. No prior section content displacement was observed. Projects becoming a live link is intentional. See `audit.json` for bounds and counts.

## Verification and recovery

Checkpoint D was the last completed checkpoint before interruption. The initial Projects-only run passed 21 of 23. Chromium restored focus to the document on reload and user activation was unreliable for forcing autoplay rejection. Direct fragment focus is checked before reload. The test verifies the restored selection after reload and sends the keyboard action to that tab. The rejection fixture deterministically rejects the first play on each element. Load failure has its own test. All three tests passed three repetitions (9/9). The first full log ended after 8 of 148 passes with no final status. The recovery run used a fresh export, preserved the old results and required no application changes.

| Check from the application root | Final result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 filenames and sizes matched |
| `node --test tools/content.test.mjs` | 11/11 passed, including all 9 earlier tests |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Next.js 16.5.3 static export passed, 4/4 generated, root and Cognizant plus framework error output |
| `npm run test:e2e -- --workers=1` | 148/148 passed in 1.4 minutes, no failures or skips |
| `git diff --check` | Passed |
| `git status --short --untracked-files=all` | 18 modified, 11 untracked, nothing staged |

Node 24.7.0 and the existing lockfile. Chromium 161.0.8219.4. Browser totals were About 17, Cognizant 23, Experience 22, foundation 10, Home 26, navigation 26 and Projects 24. The 124 earlier cases were retained. No forced clicks, test skips or timeout increases. The static server reported a harmless NO_COLOR / FORCE_COLOR warning.

Local ignored evidence under `artifacts/review/3a/` includes the gallery with 32 loaded images and 133 checked local links, `first/`, `final/`, `zoom/`, `baseline-check/`, `regression.json`, `audit.json`, `projects-failure/` traces, `retest.log`, the interrupted `full.log` and `interrupted-results/`, and final `resume-*.log` and `resume-full-results/.last-run.json`. Use these files when resuming. The original 2C evidence remains separate.

## Working tree

Repository root `C:/IMPORTANT/Portfolio.Ankan.Latest`, branch `master`, HEAD `c7f217c`. Paths below are relative to the application root.

**Modified**

- `AI_HANDOVER.md`
- `DEVELOPMENT_PROGRESS.md`
- `docs/ARCHITECTURE.md`
- `docs/EDIT_CONTENT.md`
- `playwright.config.ts`
- `src/components/PreviewPlayer.module.css`
- `src/components/PreviewPlayer.tsx`
- `src/components/SectionRuler.tsx`
- `src/components/sections/Home.tsx`
- `src/components/sections/index.ts`
- `src/content/projects.ts`
- `src/content/selectors.ts`
- `tests/e2e/about.spec.ts`
- `tests/e2e/cognizant.spec.ts`
- `tests/e2e/experience.spec.ts`
- `tests/e2e/home.spec.ts`
- `tests/e2e/navigation.spec.ts`
- `tools/content.test.mjs`

**Untracked**

- `docs/SELECTED_WORK_REVIEW.md`
- `public/media/Inventory-API-Flow.mp4`
- `public/media/Inventory-API-Flow.webp`
- `src/components/ProjectPreview.module.css`
- `src/components/ProjectPreview.tsx`
- `src/components/ProjectSelector.tsx`
- `src/components/SectionAction.tsx`
- `src/components/sections/SelectedWork.module.css`
- `src/components/sections/SelectedWork.tsx`
- `src/components/usePageSearch.ts`
- `tests/e2e/projects.spec.ts`

Suggested commit message is `feat(projects): add responsive Selected Work and expandable Inventory API preview`.

Await explicit owner visual approval of 3A. No staging, commit, push, deployment or 3B work.
