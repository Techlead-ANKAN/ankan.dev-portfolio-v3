# Milestone 5B · Final responsive refinement

Owner authorization followed the 5A commit `9b8785c`. The production content, private reference inventory, local fonts, media files and dependencies remain as approved. This report records local static-export verification and the pending owner visual review.

## Findings and corrections

| Finding | Cause | Correction |
| --- | --- | --- |
| Landscape sections required excessive scrolling before showing artwork, media or contact actions | Portrait stacking and taller ruler applied at short landscape heights | 36rem ≤ width < 64rem and height ≤ 30rem uses a 64px ruler, smaller independently calibrated typography, bounded media and suitable split compositions |
| Inventory toolbar exceeded a 191px effective viewport by 9px | Fixed label/control space in a narrow row | Wrap controls beneath the label at very narrow widths and move the expanded close action to a separate row |
| Windows WebKit videos paused when the native loop sought to zero | Native loop retained a paused state after the seek | Resume at the seek boundary only while an eligible playback effect is active. Remove the listener on pause, hiding, offscreen suspension or cleanup |
| Early reload during the splash could lose the selected fragment in WebKit | Browser reloaded at the top while preserving the fragment | Recover an unapplied initial fragment after load and respect native history restoration |
| Cross-engine test differences | Windows WebKit reports rendered media dimensions and its native media requests bypass the Playwright observer. Firefox reports the splash event as a 32-bit float. Virtual Skills time can advance before queued visibility work runs | Check media aspect ratios and the actual loaded source, capture native HTTP requests at the server, preserve the 1.65s timeline at microsecond precision and drain visibility tasks before advancing the virtual clock |

The existing 140rem shared maximum width keeps the 3440px layout readable. Home and About use bounded artwork rather than increasing it to fill the ultrawide. Skills retains the workflow in reading order on short landscape. Longer sections, form and case studies scroll naturally above the ruler. The accepted primary layouts remain in use.

### Height comparison at 844 × 390

Measured section or article height in CSS pixels, including its normal padding.

| Page | Before | After |
| --- | ---: | ---: |
| Home | 931 | 390 |
| About | 875 | 382 |
| Experience | 957 | 442 |
| Selected Work | 941 | 450 |
| Skills in Practice | 1072 | 864 |
| Contact | 906 | 335 |
| Cognizant | 1279 | 481 |
| Wild By Nature | 1602 | 751 |
| Inventory API | 1285 | 529 |

The ruler changes from 96px to 64px at this size. The final scroll-end measurements have at least 11.52px clearance for the last measured content item. The baseline contact clearance diagnostic mistakenly included a closed disclosure's hidden fields. Final measurement excludes closed details.

## Viewport and page verification

All dimensions are CSS pixels at DPR 1 unless specified. The three device estimates must be confirmed on the owner's hardware.

| Category | Sizes |
| --- | --- |
| Mobile | 320×640, 360×800, 375×667, 390×844, 393×877 (Realme), 412×924, 430×932, 390×1180, 390×1360 |
| Mobile landscape | 667×375, 844×390, 877×393 |
| Tablet | 768×1024, 820×1180, 1024×768, 1180×820 |
| Laptop | 1280×720, 1366×768, 1440×700, 1440×900, 1536×730 (MSI) |
| Desktop and monitor | 1920×1080, 2400×1440, 2560×1440 (Acer), 3440×1440 |
| Extra legacy and stress views | 320×480, 320×520, 320×768, 390×476, 390×761, 1440×789, 2560×1262, 191×474, 279×681, 308×751, 720×450, 768×365, 640×320 |

The Chromium baseline saved 542 measurements. Final Chromium capture saved 543 across 38 viewport configurations, including all 25 required configurations, expanded states and scroll ends. All passed, with zero horizontal overflow, observed out-of-bounds content or audit errors. The measured buttons and summaries met the 44px target (rounding tolerance 0.5px). The ruler may intentionally scroll horizontally to expose every destination at narrow widths.

| Page or state | Result |
| --- | --- |
| Splash | Centered logo at all 25 sizes, representative animation keyframes, 1.65s timeline and reduced motion |
| Home | Natural viewport fit, CTA and independently sized layered illustration |
| About | Portrait artwork and copy aligned, education reachable |
| Experience | Both entries and preview aspect ratios, concurrent playback, scroll and case-study links |
| Selected Work | Selection and query persistence, preview, expanded dialog, study navigation |
| Skills | Scaled workflow, programmable motion, scroll and pause/replay |
| Contact | Four channels, disclosure and field access, safe-area/keyboard shrink |
| Cognizant, Wild By Nature, Inventory API | Study media, complete scroll, ruler return and keyboard controls |
| Message form | Idle, invalid, sending, success, rate limit, logical rejection, uncertain server response, invalid JSON, offline and timeout. Provider intercepted |
| Expanded players and fallbacks | Overview and detail dialogs, failed-media text equivalents, 404 page |

The continuous sweep covered 1,576 measurements of the index and three case-study routes across intermediate widths from 191 to 3440, at heights 390, 730, 900 and 1440. Exact boundaries include 575/576/577, 767/768/769, 1023/1024/1025, 1439/1440/1441, 1919/1920/1921, and representative height boundaries 479/480/481 and 767/768/769. Before had six overflow findings, all associated with extreme-width Inventory. After had zero. Evidence is in `sweep-before.json` and `sweep-after.json`.

## Accessibility and interaction

- Native Chromium zoom used the browser extension API to set and read back 100%, 125%, 150% and 200% at 1440×900, 1536×730 and 640×1280. All 120 views passed. Effective 200% widths were 720, 768 and 320. Checked the six overview sections, form and three studies, focus and scroll-end clearance. Saved 48 native screenshot examples.
- DPR 1.25, 2 and 3 captured in 32 views, including simulated mobile touch, safe-area insets and a shrunken viewport while the textarea retained focus. No horizontal overflow in these measurements.
- Four accessible DOM snapshots of the Inventory study verified headings, accessible study navigation and content. Existing keyboard tests cover focus, names, ordered interaction, disclosure, field validation, the expanded dialog and return focus. Reduced motion and no-script behavior remain covered.
- Palette contrast calculations (WCAG relative luminance): ink on paper 15.97:1, muted on paper 6.52:1, error text on paper 6.21:1, light diagram labels on dark ink 10.93:1 and warm status text on dark ink 7.40:1. Approved orange on paper is 2.90:1, used for the dots and arrows. Preserve the approved palette, accessible link names and keyboard focus indicators. A full WCAG conformance audit and physical assistive technology testing remain outstanding.

## Visual comparison

Independent canonical screenshots at 390×844, 1440×900 and 2560×1440 compare the six sections, open form and three studies to 5A. 29/30 images match pixel for pixel. The open form at 2560×1440 differs at nine antialiased/edge pixels, eight within the small region x2332–2334/y711–714 and one at x224/y786. Channel differences are at most eight levels. No meaningful change in geometry or composition was observed. Raw pairs and exact pixel counts are in `approved-after/log.json`, with the prior approved images in `../5a/after/`.

Landscape comparisons cover the corrected page compositions, form and players across all three landscape sizes. The visual overview in `landscape-comparison.jpg` shows before on the left and after on the right. Individual full-resolution captures are in `before/` and `after/`. Ultrawide uses the original bounded layout. Review all image links in the local gallery.

The 191px toolbar and dialog comparison is available in `narrow-comparison.jpg`. The baseline was produced from HEAD in a disposable build, with the final captures taken from the normal export. The label wraps on separate rows and the close action is clear of replay. The targeted regression verifies both controls and focus restoration.

## Modular content and static integrity

The isolated content-only fixture passed 225 measurements (nine views at each of the 25 mandatory configurations), plus 12 native 200% fixture zoom views. This uses longer employer and project names, extended descriptions, extra employers/projects/sections, altered media and links, missing optional content, reordered navigation and default selection. The restored fixture builds the original published Inventory API route, verifies invalid-default fallback and accepts its query override. The empty fixture exports successfully with no public generated fallback directory. All temporary fixture files were confined to disposable folders and removed. The original 14 mixed-collection HTTP checks from 5A remain applicable because this milestone leaves route generation and cleanup intact.

The final normal export passed 12 HTTP checks with four public pages returning 200, and both reserved routes, their index.txt data files, temporary fixture routes and an unknown path returning 404. The normal export contains no fixture or reserved fallback paths. No portfolio content module or media asset was modified.

## Verification commands and evidence

Windows, Node v24.7.0, npm 11.12.1, Git 2.47.0, existing Next 16.5.3 and Playwright 1.66.1. Existing Chromium plus Firefox and WebKit binaries from the same Playwright installation. No dependency or lockfile changes. Results are saved inside `artifacts/review/5b/`.

| Command or audit | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 34/34 filenames and sizes matched |
| `node --test tools/content.test.mjs` | 23 passed, no failures or skips |
| `npm run lint` | Passed, repeated on the final test sources |
| `npm run typecheck` | Passed, repeated on the final test sources |
| `npm run build` | 6/6 pages generated and postbuild completed |
| `npm run test:e2e -- --workers=1` | 283 passed in 5.2 minutes, all 276 previous cases and seven focused additions |
| Static HTTP check | 12/12, `static-http.json` |
| Running localhost preview | 12/12, `localhost.json` |
| Continuous resizing | 1,576/1,576 |
| Native browser zoom | 120/120 original views and 12/12 isolated fixture views |
| Chromium page/state measurements | 543/543 |
| Additional browser measurements | Firefox 136/136, WebKit 136/136 at eight representative sizes each |
| Additional Playwright browser suite | 48/48 in 1.9 minutes (16 per Chromium, Firefox and WebKit) |
| Isolated fixture | 225/225, restored and empty exports passed |
| Prior primary screenshot comparisons | 29 identical and one nine-pixel edge difference |
| Git whitespace check and status | Passed. 22 modified, two new files, no staged changes |

The expanded regression runs use a single Playwright worker and temporary Node heap settings to reduce local resource pressure. No assertions were removed and there are no skipped test cases. The additional cross-browser run covers the seven responsive cases and nine motion, visibility, splash, early reload and static HTML checks per engine. The direct HTTP-server log identifies the native WebKit media requests that are outside the Playwright observer.

## Local performance comparison

Three fresh Chromium loads at each of three viewport sizes before and after, served locally with no network throttling. Values below are medians. These are diagnostic measurements, with normal run-to-run variation.

| Size | LCP before → after | FCP before → after | CLS before → after | Resource requests |
| --- | --- | --- | --- | --- |
| 390×844 | 240 → 192 ms | 240 → 192 ms | 0 → 0 | 13 → 13 |
| 1440×900 | 268 → 220 ms | 268 → 220 ms | 0 → 0 | 13 → 13 |
| 3440×1440 | 260 → 228 ms | 260 → 228 ms | 0 → 0 | 13 → 13 |

| Encoded resource bytes | Before | After |
| --- | ---: | ---: |
| HTML | 48,880 | 48,880 |
| JavaScript | 505,845 | 506,404 |
| CSS | 60,834 | 67,756 |
| Fonts | 48,368 | 48,368 |
| Images | 1,008,953 | 1,008,953 |
| Video on Home initial load | 0 | 0 |
| Total resources excluding HTML | 1,624,000 | 1,631,481 |

The additional layout rules and browser recovery logic increase local resource bytes by 7,481 (0.46%). Images, fonts and initial request count remain identical. No video is requested during the initial Home load. Experience and Inventory request the existing media sources when eligible. The preserved 1.65s splash duration is verified independently by the browser tests. Production Core Web Vitals measurements and advanced optimization remain for a later authorized milestone. Raw samples are `performance-before.json` and `performance-after.json`.

## Changed files

- `src/content/theme.css`
- `src/components/{CaseStudy,ProjectPreview,ProjectStudy,SectionRuler}.module.css`
- `src/components/{PreviewPlayer,SectionRuler}.tsx`
- `src/components/sections/{Home,About,Experience,SelectedWork,Skills,Contact}.module.css`
- `tests/e2e/{experience,inventory,skills,splash,responsive}.spec.ts`
- `docs/{DESIGN,ACCEPTANCE,RESPONSIVE_AUDIT,FINAL_RESPONSIVE_REVIEW}.md`
- `AI_HANDOVER.md` and `DEVELOPMENT_PROGRESS.md`

Generated review screenshots, logs, measurements and scripts are local ignored artifacts. The gallery is `artifacts/review/5b/index.html`, with 15 groups and 1,046 verified image links.

## Remaining limitations and owner review

- Actual Realme, MSI and Acer viewport dimensions, physical Safari and mobile browser chrome/keyboard behavior require hardware review. Playwright WebKit runs on Windows. Native browser zoom was exercised in installed Chromium. The safe-area and keyboard changes are emulated.
- Screen-reader output was checked through DOM accessibility snapshots and automated semantic assertions. Physical assistive technology and a full WCAG conformance review remain outstanding.
- All message submission testing used intercepted local mocks. Live inbox receipt and Reply-To remain unconfirmed. The missing optional project URLs and media established during earlier milestones remain subject to owner input.
- Review the gallery and the live preview, including the accepted portfolio primary sizes and the landscape refinements. Preserve the approved colors and content. Advanced performance, SEO and deployment are outside this milestone.

## Review and recovery

The local static server is running with PID recorded in `artifacts/review/5b/preview-pid.txt`. From the application root, run `npm run preview` if it is stopped. The review URLs are:

- [Home](http://127.0.0.1:4173/#home), [About](http://127.0.0.1:4173/#about), [Experience](http://127.0.0.1:4173/#experience), [Selected Work](http://127.0.0.1:4173/#projects), [Skills](http://127.0.0.1:4173/#skills), [Contact](http://127.0.0.1:4173/#contact)
- [Cognizant](http://127.0.0.1:4173/experience/cognizant/), [Wild By Nature](http://127.0.0.1:4173/experience/wild-by-nature/), [Inventory API](http://127.0.0.1:4173/projects/inventory-api/)

Open a fresh independent tab for the splash and choose Write a message to see the Contact form. Open the gallery from the file system for all mocked response states. The engineering verification is complete. Stop for owner visual approval of 5B. Resume only after explicit authorization of the next milestone; reuse the two passed result files and the final measurements unless later code invalidates them. No staging, commit, push or deployment performed.

Recommended Conventional Commit message: `fix(ui): refine responsive layouts and cross-browser playback`.
