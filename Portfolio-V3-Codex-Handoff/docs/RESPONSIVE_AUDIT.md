# Portfolio V3 · Milestone 2B.1 engineering report

21 December 2026 · A–G verified in Chromium · Awaiting owner visual approval · 2C blocked

The three sections now fit at both short laptop sizes. At 1440×700, About gained 119 CSS pixels of clearance and Experience gained 103. At 390×844 the employers have twice the previous separation, with natural scrolling for the second frame. Both previews play together under normal autoplay policy.

Open [the local screenshot comparison](../artifacts/review/2b.1/index.html) or visit [Home](http://localhost:3000/#home), [About](http://localhost:3000/#about) and [Experience](http://localhost:3000/#experience) at 100% zoom. Direct entry and refresh worked on the existing development server and the production export. If stopped, use `npm run dev` in Portfolio-V3-Codex-Handoff. For the built version use `npm run preview` at http://127.0.0.1:4173/ and stop that preview before running Playwright.

## Visual decisions

Dimensions are CSS pixels, rounded where useful. The comparison uses the pre-correction 2B implementation. The three owner WebPs were unavailable locally. The owner's descriptions and measured short viewports guided proportional corrections. Preserved Inter, graphite, paper, orange, the plate art, navigation, copy, dates and the CTA to /#projects. The [design standards](DESIGN.md#responsive-rules) document exact values and limits.

| Section | Size | Finding and change | Verified result |
| --- | --- | --- | --- |
| Home | 390×844 | The name dominated a working illustration. Adjusted only the mobile name curve, 93.4 → 88.2. | Kept 18px intro, 231×237 plates, CTA and all four leaders. Clearance 47.5 → 57.5. |
| Home | 1440×900 | A width-led 151px name and 534px plate also applied at 700px tall. Used 46/54 columns and separate height caps. | Name 126px and plate 450×461 at 900px tall. Name 112px and plate 412×422 at 700px. |
| Home | 2560×1440 | Unbounded growth made the name and stack dominant. Capped each independently. | Name 229 → 204, plate width 801 → 723. Intro 32 → 30. Labels stay attached. |
| About | 390×844 | Existing density worked. Preserved phone type, spacing and badge. | 342×217 frame starts at y26. Both education rows clear the ruler by 20px or more. |
| About | 1440×900 | Frame sized separately from text and available height. Centered 44/48 columns and constrained the frame and type. | 560×610 → 493×534 at y122. Title 76 → 67. Body 21.5 → 20.5. Badge and both awards visible. |
| About | 2560×1440 | 114px heading and 32px body competed with the photo. Bounded both and centered the frame. | Heading 100, body 28, frame 930×995 → 861×933. Education can wrap. |
| Experience | 390×844 | Only 8px top padding after the divider. Made the two groups symmetric and increased the second summary from 14 to 15. | First frame to second date 26 → 50, both media gaps 20. Frames stay 342×123. Last frame scrolls fully above ruler. At 412×924 the gap is 53 and both fit. |
| Experience | 1440×900 | Video width and row density left 27px at the bottom. Limited video by both dimensions and adjusted type and row padding. | Frames 682×246 → 632×228. Company type 49.7/43 → 44.2/38.9. Bottom clearance 71. |
| Experience | 2560×1440 | Large names and 1194px videos filled most of the usable height. Set independent type and frame maxima. | Names 79/70 → 64/56, frames 1008×363, clearance 39 → 134. Both 25:9 ratios retained. |

## All measured sizes

Actual inner width × height, Chromium 100%, DPR 1. Ruler height and initial clearance from the lowest measured content edge to the viewport bottom minus the reserved ruler, before → after. Single numbers are unchanged. A negative value indicates a scroll distance to reveal the content. Home's ruler moves with its reserved space on short screens. The last column identifies sections that need scrolling after correction. All 72 captures had zero horizontal spill, the correct active marker and fragment top within 1px.

| CSS viewport | Ruler | Home | About | Experience | Scroll after |
| --- | --- | --- | --- | --- | --- |
| 320×640 | 91 | -51.7 → -43.7 | -123.3 | -116 → -176.1 | All three |
| 390×844 | 91 | 47.5 → 57.5 | 20 | 25.5 → -51.3 | Experience |
| 412×924 | 91 | 95.8 → 106.4 | 76 | 79.5 → 19.7 | None |
| 768×1024 | 96 | 0.7 → 48.4 | 7.5 → 32.8 | 15.6 → -24.8 | Experience |
| 1024×768 | 96 | 137.1 → 155.6 | 75.8 → 129.4 | 95.4 → 91.7 | None |
| 1280×720 | 111.1 → 96 | 52.7 → 101.5 | 3.1 → 77.2 | 17.4 → 34.1 | None |
| 1366×768 | 116.6 → 98.3 | 58.1 → 113.6 | 10.2 → 84.5 | 21.5 → 37.8 | None |
| 1440×700 | 121.3 → 103.7 | 2.8 → 87.3 | -62.7 → 55.9 | -74.6 → 28.2 | None |
| 1440×900 | 121.3 | 108.1 → 158.8 | 62 → 122.3 | 27.1 → 71 | None |
| 1536×730 | 127.4 → 110.6 | 0.9 → 90.7 | -70.2 → 57.9 | -90.3 → 28.7 | None |
| 1920×1080 | 151.7 | 120.9 → 171.2 | 65.8 → 113.6 | 59.4 → 50.8 | None |
| 2560×1440 | 192 | 198.5 → 253.4 | 115 → 157.6 | 39.2 → 134.4 | None |

The tablet's previous 0.7px Home margin and 7.5px About margin increased without shrinking phone copy. On short phones the last item can scroll above the ruler. The outline of the focused second preview had previously reached the ruler. Adding 8px to the focus scroll margin now leaves at least 8px to the button edge at all 12 sizes.

## Playback evidence

A single observer on Experience and document visibility control eligibility. Each PreviewPlayer owns its own pause, explicit play, blocked and error states. The removed employer toggle had no separate task. A partially visible section can run both previews even when the lower one is below the fold. Home has no initial preview requests. Both muted inline loops preserve their frames. No expansion control existed for these overviews. Detail arrows remain unavailable, separate from the controls.

| Action | Cognizant seconds | Wild By Nature seconds |
| --- | --- | --- |
| Normal start → second sample | 0.532 → 0.861 | 0.531 → 0.859 |
| Seek near end → automatic loop | 20.533 → 0.057 | 8.668 → 0.188 |
| Pause first → Home → Experience | 0.794 throughout | 1.248 → 1.270 paused → 1.593 |
| Explicit resume, then pause second | 1.122 → 1.467 | 1.937 → 1.957 paused |
| Real background tab, two samples → restore | 0.9219 paused → 1.4651 | 0.9201 paused → 1.4620 |
| Restore after manual pause | 1.467 paused | 2.0097 → 2.5538 |

[Touch playback](../artifacts/review/2b.1/playback.json) records 390×844 Chromium 159.0.8154.6. Separate Playwright windows kept document.hidden false, so [the tab log](../artifacts/review/2b.1/tab.json) uses actual same-browser tab activation with document.hidden true. The automated test also dispatches visibility changes. Simulated NotAllowedError produced two explicit play prompts. Both clips advanced after retry. Reduced motion held both at zero until opt-in. Simulated failed media retained its frame and allowed the other clip to play.

Both overview MP4 hashes match the private originals in Reference/Experience Page. The exported media folder contains the stack SVG, two overviews and two posters. The only changes to the owner's experience.ts since the session began are the two Wild By Nature URL literals. Renamed the two untracked runtime copies from the WildByNature stem to the original hyphenated stem. No change to reference bytes, registry sizes, dates or study descriptions.

| Employer | Active overview in public/media | Future detail only |
| --- | --- | --- |
| Cognizant | Experience-Cognizant-Motion.mp4 | Cognizant-Claim-Routing.mp4 |
| Wild By Nature | Experience-Wild-By-Nature-Motion.mp4 | Wild-By-Nature-Mentor-Flow.mp4 |

## Verification and limits

- Workspace A and audit B started on master at c3a0160 with uncommitted 2B work. Node 24.7.0, Next 16.5.3 static export, TypeScript, CSS Modules and local fonts preserved. Existing dependencies used without installation. npm reported extraneous @emnapi/runtime, @img/sharp-wasm32 and tslib. No package or lockfile changes.
- Baseline reference, content, lint, type and build checks passed. Browser baseline 83/84 with one intermittent navigation fixture failure and zero skips. Waited for hydrated navigation before adding fixture nodes. Preserved six-link checks. C and D changed proportional geometry and removed selection gating. Updated the corresponding frame targets and assertions, added the three omitted sizes and checked scroll end instead of forcing a single mobile screen.
- E included an initial duplicate test name corrected by including height. A parallel run exhausted memory, 91/98 passed. The next serial run passed 97/98. Waiting for the scheduled ruler measurement fixed the 320px timing failure. The first clean run passed 101/101. Restored the Experience marker and screenshot check and added the standalone keyboard measurements to the saved test. A follow-up run had one worker memory failure and a mobile tap timeout (99/101). Repeated against the same export with process-local NODE_OPTIONS set to `--max-semi-space-size=3 --max-old-space-size=176` to reduce memory pressure. No application settings changed.
- Final commands from the application root follow. No skipped tests. No dependencies installed, private assets changed, staging, commit, push, deployment or detail implementation.

| Command | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31. Hashes of all references and nine prior 2B review files unchanged. |
| `node --test tools/content.test.mjs` | 7 passed, 0 failed, 0 skipped |
| `npm run lint` and `npm run typecheck` | Both passed |
| `npm run build` | Production static export passed. Verified out/ via sirv. |
| `npm run test:e2e -- --workers=1` | 101 passed, 0 failed, 0 skipped in 48.4s |
| `git diff --check` and `git status --short --untracked-files=all` | Whitespace clean. Existing and new work remains unstaged. |

- Tested active marker, direct fragments, reload, history, keyboard, simulated touch, no-script anchors and fallbacks, CTA, unavailable destinations, delayed fonts and media, layout stability, simulated safe-area spacing and double text size. Native 200% browser zoom changed 1440×900 to 720×450, 1536×730 to 768×365 and 640×1280 to 320×640. All nine section visits matched scroll width to inner width and anchored at y0. No Firefox, Safari, physical devices or screen readers tested. Actual owner browser chrome and laptop viewport remain unknown.
- A standalone Howrah Bridge photo was unavailable. Retained the approved placeholder and Kolkata badge. Confirm the Wild By Nature architecture description against Mentor Flow before any future detail publication. No changes to factual copy.
- F updated permanent standards in AGENTS, DESIGN and ACCEPTANCE. ARCHITECTURE now records the change in responsibility between section visibility and per-player controls. REFERENCES documents the canonical mapping. Both tracking files record A–G.

## Review files and next step

Under `artifacts/review/2b.1/`, open `index.html` for all 36 pairs and 14 supplemental scroll views. Each of `before/` and `after/` contains `{home,about,experience}-WIDTHxHEIGHT.png` and `measurements.json`. The raw viewport captures are unchanged. Supplemental full views join scroll captures. Before uses `-scroll.png` to avoid a full-page browser capture artifact that exposed the offscreen skip link. After uses `-full.png`. Review also includes `focus.json`, `playback.json`, `tab.json`, and `zoom/log.json` with nine zoom PNGs. These artifacts are ignored locally.

Changed in 2B.1, relative to the starting workspace, including renamed runtime copies and this report:

- `DEVELOPMENT_PROGRESS.md`
- `AI_HANDOVER.md`
- `tests/e2e/home.spec.ts`
- `tests/e2e/about.spec.ts`
- `tests/e2e/experience.spec.ts`
- `src/content/theme.css`
- `src/components/sections/Home.module.css`
- `src/components/sections/About.module.css`
- `src/components/sections/Experience.module.css`
- `src/components/sections/Experience.tsx`
- `src/components/PreviewPlayer.tsx`
- `src/content/experience.ts`
- `docs/REFERENCES.md`
- `public/media/Experience-Wild-By-Nature-Motion.mp4`
- `public/media/Experience-Wild-By-Nature-Motion.webp`
- `src/app/globals.css`
- `tests/e2e/navigation.spec.ts`
- `AGENTS.md`
- `docs/DESIGN.md`
- `docs/ACCEPTANCE.md`
- `docs/ARCHITECTURE.md`
- `docs/RESPONSIVE_AUDIT.md`

Review the gallery and live playback. Wait for explicit visual acceptance before 2C. Suggested commit message `fix(ui): refine responsive layouts and concurrent experience playback`.

## Milestone 5B permanent responsive additions

- Evaluate both width and height at the short-landscape breakpoint. The tested range is 36rem inclusive to 64rem exclusive, at heights of 30rem or less. Reserve 64px for the ruler, reduce individual gaps and use side-by-side content and media where appropriate. Keep full-width diagrams and naturally scrolling extended content when needed.
- Keep the shared ultrawide cap. Resize continuously across breakpoint boundaries, with height changes around 480px and the existing short-desktop boundary. Check narrow effective viewports and allow media controls and labels to wrap below 240px.
- Check all four native browser zoom levels, multiple device pixel ratios, simulated safe areas and mobile keyboard viewport changes. Preserve heading semantics, accessible names, keyboard focus and independent media play/pause. Windows WebKit native media looping can require playback recovery after a seek to zero. Only recover within an eligible playback session and remove the recovery listener before pausing.
- Run local Chromium, Firefox and WebKit compatibility checks. Record actual hardware and screen reader checks separately. Keep local performance measurements distinct from production field metrics. Use the expanded content-only fixture and compare approved primary captures before requesting visual approval.

See [Final responsive review](FINAL_RESPONSIVE_REVIEW.md) for measurements and evidence.
