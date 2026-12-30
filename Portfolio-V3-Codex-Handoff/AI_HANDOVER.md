# AI handover · Portfolio V3

## SCROLL-01 · Developer Stack

F · SCROLL-01 engineering complete, manual approval pending. Read [review and checklist](docs/SCROLL_REVIEW.md) and [architecture](docs/SCROLL_ARCHITECTURE.md). Changes are confined to the index CSS import, stack.css, SectionRuler.tsx and its CSS, developerStack.ts, scrollAssist.ts, scroll.spec.ts and project documentation. Supplied docs/SCROLL-01-CODEX-GUIDE.md remains unmodified. All earlier progress entries below are historical. Final tests include 289 browser passes with one worker, 27 Node tests, 5 SEO tests, 42 cross-browser cases and 120 zoom views. No release actions. Next action is owner visual review at http://127.0.0.1:4260/ and http://127.0.0.1:4261/ (restart with node artifacts/review/scroll-01/preview.cjs). Keep the existing Wild card axe finding, software frame cost and physical-device checks visible. Wait for approval.

E verified · Final 289/289 one-worker Playwright run passed in 4.5 min, 27 Node and five SEO tests passed. All 42 browser/viewport cases and 120 native zoom views passed. The final export and gallery are available on 127.0.0.1 ports 4260 and 4261. Checked all six WebM clips and 508 gallery assets. Final GPU frame rates 106.8 at 1440 × 900 and 118.7 at 2560 × 1440. See the software-renderer trade-off in the review. Next finish F including limitations, Git checks and owner handoff.

E in progress · 14/14 export tasks, 18 HTTP checks and 42/42 cross-engine configurations passed after fixing WebKit scroll anchoring and 320px ruler overflow. All six new Chromium checks passed inside the running single-worker suite. Both isolated fixture builds passed, including reserved-route 404s. 221 before and after measurements, 224 of 241 exact screenshot pairs. Real scrollbar drag held at y1393 after release. axe reported the same existing Wild card naming rule on original and final exports. Architecture documented. Resume with full.log, zoom.log, seo.log and capture.log, paired perf runs, gallery and final SCROLL_REVIEW.md. No release actions.

D · Dedicated scroll checks passed 5/5 on the production export. An initial 4/5 run revealed a passive wheel event after the compositor already changed scrollY. The assist now samples the previous scroll event. Verified native keyboard and Tab, video isolation, swipe/orientation, dynamic tall content, preference changes, endpoint alignment and interruptibility. Next run E (matrix.cjs in artifacts/review/scroll-01, isolated data, full one-worker suite, captures and performance).

C · Integrated scrollAssist.ts with SectionRuler.tsx and its module stylesheet. Wheel completion uses gesture distance, velocity and direction. The pin interpolates between actual link centers, while explicit navigation remains native. Build, lint, types and 33/33 prior navigation and responsive checks passed. Added tests/e2e/scroll.spec.ts. Next run them for D, inspect mobile, focus, long content, modality changes and frame pacing.

B · Core layers in src/app/{page.tsx,stack.css}, src/components/{SectionRuler.tsx,developerStack.ts}. Typecheck and export passed. Inspected sample0.46.png against the 2.18 s frame. All five midpoints kept 1440 × 5400 document geometry. Next synchronize ruler, manage deliberate wheel settling and verify interruption and native history.

A · 30 Dec 2026. Started from 6065c98 with three untracked SCROLL documents in docs/. The guide is there, the read-only 21.13 s video is in ../Reference/Scroll Animation/. Inspected the layered edge at 2.18 s and reverse at 15.88 s. Chose native document geometry, disposable transforms and one ruler frame loop. Baseline export, 34 references, 27 Node tests, 33 navigation/responsive tests and 221 geometry records passed. See artifacts/review/scroll-01/{baseline,before,performance-before.json}. The old capture helper expected obsolete success copy, corrected only in the ignored local copy and reran. Next implement B without changing the section anchors, source content or route tree. No release actions.

## BLOG-CORRECTION-01 · engineering complete, owner visual approval pending

PDF navigation follow-up verified. Reviewed LI-004 at [localhost:4213](http://localhost:4213/blog/how-failed-logins-reveal-existing-accounts/#media). Multi-page PDFs now have previous and next arrows, a counter and arrow-key support in both views. See [PDF review](docs/BLOG_REVIEW.md#pdf-page-navigation) for the affected files and tests. Source entries and assets remain untouched. If the preview expires, use `npm run blog:review -- --drafts`. Next action is owner review of the three-page draft and the outstanding layout approval. No release actions.

Final checkpoint. The layout, anchor and cold-load corrections are verified. Review [the evidence and manual checklist](docs/BLOG_REVIEW.md) before any further work. At 1536×730 the three owner cards end at y667 and LI-001's first section ends at y506. The six examples fit through y1236 at 2560×1440. All ten matched phone comparisons were byte-identical. At 412×823 all 15 delayed-font tests retained title height and article position. LI-003's final mobile Lighthouse median CLS was zero.

Changed `src/app/blog/page.tsx`, `src/components/blog/blog.module.css`, `src/components/blog/Controls.tsx`, `tools/check-blog.mjs`, `AGENTS.md`, `docs/DESIGN.md`, `docs/BLOG_REVIEW.md` and both tracking files. The owner added LI-003 and LI-004 during the work. The local export includes LI-003 alone. LI-001, LI-002 and LI-004 remain drafts. Preserve records and media, other pending work and the existing module configuration.

Verification passed for 34 references, 27 Node tests, lint, TypeScript, 14/14 static generation tasks, five SEO tests and public route audit. Final blog checks passed on all three engines, including 144 fixture, 240 owner and 96 public geometry checks, 16 native zoom cases and 14 automated accessibility scans. Reused 283 portfolio passes and 33 navigation/responsive reruns. See `artifacts/review/correction/current/`, `regression.log` and `nav-final.log`.

Next action is manual owner review on physical devices at http://127.0.0.1:4223/blog/ and http://127.0.0.1:4221/blog/ with screenshots at http://127.0.0.1:4224/ and the local release at http://127.0.0.1:4225/blog/. See the report to restart previews. No staging, commit, push, deployment or subsequent milestone. Earlier checkpoints below are historical.

### Resumption history

Checkpoint 4. The prior run finished the fallback exports, viewport checks and screenshots after checkpoint 3. Source comparison confirmed LI-003 is now published locally while LI-001 and LI-002 remain drafts. The release export must contain only the owner's valid-jwt-access-denied article. Production build, SEO, lint, typecheck and 27 tests passed after refreshing that input. The matching template and media are covered by the earlier 283 portfolio regressions and 33 navigation/responsive reruns.

At 412×823 the original review story and both drafts kept their line counts under a forced font delay. The new LI-003 heading moved 34.55px. Applied an 11em headline measure below 28rem in `src/components/blog/blog.module.css`. Resume by checking the three isolated builds, production and article verification under `artifacts/review/correction/current/`. Repeat delayed-font checks and update the gallery, blog review and both logs. Do not modify the owner's records, publication dates or module settings.

### Earlier checkpoints

Checkpoint 3. All 283 portfolio tests passed on one worker. Fixed premature WebKit input and incorrect section highlighting in `src/components/blog/Controls.tsx`. The 24-size review checks and anchor checks now pass in Chromium, WebKit and Firefox. In each engine both drafts and their listing passed 48 geometry checks at DPR 1.25. All ten phone listing PNG pairs were byte-identical. Measured full prose lines reached 87 characters, so the final CSS uses a 55ch measure and 57rem shell. Resume by confirming `*-55.log`, `screenshots.log`, final build and SEO, then refresh the review pointers and repeat the blog browser checks, native zoom, accessibility and screenshot comparisons on these exact builds. No article changes. Owner visual approval remains pending.

Checkpoint 2. Updated `src/components/blog/blog.module.css`, removed the index's short-title attribute from `src/app/blog/page.tsx` and expanded `tools/check-blog.mjs` for complete rows, readable sections, active anchors, nonzero scroll restoration and unbroken numbering. All 27 content tests, type checking, production export, SEO, three isolated exports and Chromium's six-story checks passed. Resume from `artifacts/review/correction/` with browser logs, the one-worker regression log, comparison measurements, zoom, lint, accessibility and final documentation. Earlier servers may still point to old builds until review URLs are refreshed.

Checkpoint 1. The owner rejected the previous desktop proportions. Verified 34/34 reference files and matched the previous static preview CSS and draft source to the current working files. Captured both owner drafts and six review stories at 16 CSS sizes in `artifacts/review/correction/before/`. At 1536×730 the first six-story row ended at 1095px, LI-001's first section ended at 805px and three sidebar numbers wrapped. At 2560×1440 the second row ended at 2070px. Next bound blog typography and preview height, fix number tracks, rebuild all three isolated exports and run regressions. Preserve both drafts and the phone index. No release or staging.

## Previous blog integration · superseded visual review

The latest owner requirements supersede earlier ruler and one-column blog instructions. Both blog routes omit portfolio navigation. The listing uses two compact phone columns, two full tablet columns and three laptop or monitor columns. Main portfolio navigation remains unchanged. See [blog review](docs/BLOG_REVIEW.md) for changed paths, commands, evidence, performance, known limitations and the acceptance checklist. Use [Edit content](docs/EDIT_CONTENT.md#publish-an-engineering-note) for the next article.

Final checkpoint D. The fresh production build, lint, typecheck, 34 references, 26 Node tests, five SEO tests and all 283 browser regressions passed. The isolated builds passed 108 responsive checks, three-engine media tests, native zoom and accessibility checks. Median mobile index lab LCP fell from 2.623 s to 1.516 s. Results are in artifacts/review/notes/compact-*. Real-user metrics, physical devices, public indexing and owner approval remain open.

Next action is owner review at http://127.0.0.1:4211/blog/ and http://127.0.0.1:4214/ with gallery media at http://127.0.0.1:4212/blog/login-response-times/. If needed, restart the reference previews with npm run blog:review and npm run blog:review -- --gallery in separate terminals. Production has zero approved articles. Do not promote fixtures, invent dates, stage, commit or deploy. Keep the 5C domain hold.

### Historical checkpoints, superseded by D

Recovery C. Compact index and Back links passed 36 layout checks in each of Chromium, Firefox and WebKit. All six reference routes and the seventh gallery route passed direct entry, no-script and interaction checks. Reconfirmed 16 native zoom combinations, 80 portfolio views, eight axe scans, 34 original references, a byte-identical PDF download, and no drafts or reserved routes in the 72-file release. An isolated one-publication export passed SEO and exclusion checks. The earlier mobile benchmark is preserved under pre-compact. Resume with compact-regression.log, compact-scores.json and the final report. The review gallery runs on 127.0.0.1:4214.

Recovery B. Restored both SectionRuler sources to their original content. PortfolioNavigation now omits the ruler and floating button from blog HTML. The index has Back to Portfolio and a compact two-column phone grid with three-line title limit. Full articles retain their contents links and Back to Blog. Updated card sizing and AVIF preparation, browser navigation and hit-area tests. Fresh production build and 26 Node tests passed. Next inspect compact-capture.log, run the three-engine checks and record the fresh one-worker suite and LCP. Keep pre-compact evidence separate.

Recovery A. Rechecked the existing diff, guides, source, static export and saved reports. The six-story preview, gallery, zero-post production guard and 283-test portfolio suite were intact. Prior evidence is under artifacts/review/notes/pre-compact. The owner now requires no portfolio navigation on either blog route and a two-column phone listing. Next change the layout boundary, back links and responsive card styling, then rebuild both review exports and repeat validation. Do not release.

Started from clean 33a5568 after owner revert. Read both guides and measured the two original PNGs. Added typed editorial records, isolated fixtures, prebuild media processing, static index and article, Home CTA, floating gutter link, six unchanged ruler destinations, discovery and regression checks. Release records remain empty until the owner approves articles and dates. Keep the existing 5C domain hold.

The first pass exposed an edge link intercepting a mobile tap, obsolete single-Home-link assumptions and a WebKit missing-image test using a warm cache. Corrections are in the working tree. Continue from artifacts/review/notes/final.log and the AVIF review builds. No staging, publication or infrastructure edits.

**5C engineering verified. Owner visual review pending.** https://techlead-ankan.in/ is the official worldwide portfolio.

## 5C remediation - Semrush follow-up

A. User-supplied Free SEO Checker PDF in docs matches the Downloads original. Read-only production probes in artifacts/review/5c-remediation/live.json and www.json expose the apex 308 to www but apex canonical and sitemap. Stop any release until the owner corrects the primary host. Public GitHub confirmed. LinkedIn was rate-limited after normalization. No DNS, redirects or external accounts changed.

B. Retained https://techlead-ankan.in/. Updated src/content/site.ts and seo.ts, src/app/layout.tsx, src/components/PreviewPlayer.tsx, ProjectPreview.tsx, StudyMotion.tsx, SectionRuler.tsx, sections/Contact.tsx, sections/Skills.tsx and tools/audit-seo.mjs. Explicit production icon, 122-character summary, typed image dimensions, two identity profiles, decorative artwork semantics, detail-only high priority image hints and reduced animation/observer contention. Local release built, four static pages and 14 targets passed. Native vocabulary scan, Lighthouse reports, 48 layout views and local event measurements saved. See docs/SEMRUSH_REMEDIATION.md. Resume at regression.log and compat.log with one worker. Keep owner PDF untracked. No release or next stage.

### C - Final checks and owner hold

The read-only review also found four production 404s for the share images on www. src/app/social/[card]/route.ts now prerenders cards during Next route generation. tools/social.mjs checks output dimensions and stale files. npm run build 12/12. 4/4 HTML and 14 local targets, 23 content, 5 focused SEO, 283 single-worker regression, 48 cross-engine checks, 225 modular fixture views, all five publication scenarios, 14 mixed path checks, 30/30 exact visual pairs, lint/types and whitespace passed. All eight local SEO/accessibility/best practices categories scored 100. Mobile performance 96/96/98/92. Maximum measured local interaction 104 to 96ms. Public INP remains unknown. See [findings](docs/SEMRUSH_REMEDIATION.md) and [local reports](artifacts/review/5c-remediation/index.html). Check artifacts/review/5c-remediation/regression.log, compat.log, native-build.log, static-final.log and preview.json first after interruption. Local preview at 127.0.0.1:4173. Owner must remove apex-to-www before reversing the redirect and confirm share assets after authorization. No live changes. Await manual 5C approval.

## 5C A - Owner correction

Clean tracked baseline including Analytics. Historical .com planning superseded by https://techlead-ankan.in worldwide English. Static export, existing selectors and trailing slashes retained. Basic head only, no crawl files. 34 references checked. Next implement metadata and graph.

**Historical 5B · Final Responsive Refinement engineering verified. Owner visual approval pending.** 5A committed at 9b8785c. Owner approved 4C and 4D. Inbox and Reply-To still unconfirmed.

## Milestone 5C - Advanced SEO

### B - Static identity and route metadata

Native metadata and script-safe, connected schema graph added to the overview and both detail templates. Use src/content/seo.ts, contact.socials and public selectors. Existing heading and public links verified without scripting. Body layout preserved. The first regression flagged the Vercel-only script on local sirv and metadata contracts. Retained original project intro and employer companyName, summary and intro. Vercel Analytics now renders on VERCEL_ENV=production. Rerun the original coverage without assertion changes.

### C - Discovery and publication

Static robots and sitemap, build-time 1200x630 cards, npm run test:seo, favicon and local gallery evidence under artifacts/review/5c. Owner correction applies to all public outputs. The revised build passed the no-JS four-page audit. Isolated expanded, restored, empty, mixed and zoom fixtures produced 5, 4, 1, 2, 3 and 5 audited pages respectively. 225 fixture measurements and 12 fixture zoom views passed. 543 responsive records, 1576 resize probes and 120 native zoom views passed. 29/30 primary matches, nine pixels at the previously documented edges. D in progress. Check regression.log, compat.log, scores.json and audit-seo.log before repeating anything. Resume final checks, review gallery and owner docs. Remain local.


### D - Verification

Final production export generated 8/8. 34/34 references, 23 content, four focused SEO, four JavaScript-disabled export audits, 13 internal targets, 12 local HTTP checks plus four social images, 283/283 Chromium and 48/48 compatibility tests passed. No skips. Fixture builds passed all four publication states and new/draft variations. Local Lighthouse 13.9.1 scored 100 for SEO, accessibility and best practices on all eight runs. Desktop performance 100 on all pages. Mobile 98, 89, 91 and 89 respectively. Inspect artifacts/review/5c/isolated.log and scores.json. The mobile study LCP gap is recorded for later authorization. Build and inspection only. No deployment.

### E - Owner handoff

[Engineering report](docs/ADVANCED_SEO_REVIEW.md) includes all changed paths, constraints and results. [Gallery](artifacts/review/5c/index.html) has 23 checked links and eight simulation/report pairs. See docs/SEO_ARCHITECTURE.md, docs/PERSONAL_BRAND_AUTHORITY.md and docs/SEARCH_ENGINE_REGISTRATION.md. Preserve the canonical .in origin and verified 5C work. Live redirects, search tools, schema service validation, account changes, inbox checks and physical review pending. Wait for owner visual approval of 5C. No authorization for 6.

## Milestone 5B · Final responsive refinement

### A · Baseline

Clean master 9b8785c. Reused 5A verified baseline (276 browser, 23 content, 34 assets). Baseline Chromium audit saved 542 views across 38 sizes and 1576 resize probes. Actual 191/192px Inventory toolbar overflows 9/8px due to reserved label and controls space. Landscape at 844×390 stacks Home to 931px, About to 875px, Experience to 957px and Projects to 941px. Target short landscape compositions, preserve primary approved captures. Ultrawide 3440×1440 uses intentional readable 2240px shared cap. Browser binaries Firefox 1589 and WebKit 2413 installed through Playwright. Baseline performance, captures and metrics under artifacts/review/5b. Next correct landscape and extreme-width toolbar, then verify.

### B · Landscape and extreme-width correction

Added short-landscape styles for the existing ruler, Home, About, Experience, Selected Work, Skills, Contact and both study templates. The ruler takes 64px of usable height. The split layouts reuse existing visual language and allow content to scroll. Added a two-row Inventory toolbar for extremely narrow containers and moved the expanded close action to avoid overlap. At 844×390 the first targeted measurement reduced Home from 931px to 390px, About 875px to 382px, Experience 957px to 442px, and Contact 906px to 335px. Selected Work and Inventory media were further independently bounded. Targeted 88-view run had zero overflow or errors. Lint, typecheck and 6/6 build passed. Added seven portable responsive tests; initial Chromium, Firefox and WebKit run passed 21/21. Continue with full final captures, resize, native zoom, portable motion and 5A fixture checks.

### C · Interaction and browser verification (in progress)

Initial 21 browser checks across Chromium, Firefox and WebKit passed. The broader motion suite exposed WebKit native loop playback pausing at the seek boundary and a lost fragment on early reload. Added eligible-session loop recovery and initial-fragment recovery, preserving history restoration and the existing playback visibility boundary. All nine Chromium and nine Firefox motion checks passed on the rebuilt export. WebKit passed six of nine in the broader rerun, then passed the three separately rechecked cases after correcting test synchronization and Windows WebKit-specific media instrumentation. The real-time Skills diagnostic confirmed pause and resumed phases; fake clock tests now drain the message task queue before advancing. The final build generated 6/6 pages, references 34/34, content tests 23/23, lint and typecheck passed. The Chromium full review capture, native zoom and remaining checks are running. Evidence is under artifacts/review/5b; use the saved result files to recover. No staging or later milestone.
### C · Responsive and isolated content evidence

All 543 final Chromium views across 38 configurations, 136 Firefox views and 136 WebKit views across eight representative sizes per additional engine passed without overflow or audit errors. All 1576 continuous resize probes, 120 native zoom views, 25 centered splash measurements, 15 additional mocked form feedback views, 32 non-DPR-1 safe-area/keyboard views and the two failed-media captures passed. Native WebKit HTTP request evidence confirmed both employer previews and only the shared Inventory media URL. All 225 expanded content fixture views across 25 sizes passed, including longer names and sections, missing resources, restored defaults and empty collections. Temporary content was confined to isolated builds. The 30 approved primary screenshots have 29 exact and one nine-pixel edge difference. Gallery currently validates 1028 images. Full serial regression in progress; then finish fixture zoom, performance, final cross-browser suite and static route verification.
### D · Regression and review evidence

The complete serial Chromium suite passed 283/283 tests in 5.2 minutes, including the 276 existing and seven new tests. No failures or skips. The saved .last-run.json reports passed with no failed tests. All twelve native 200% fixture views passed after rebuilding the isolated expanded fixture. Narrow 191px before/after toolbar and dialog captures were generated from a disposable baseline build of HEAD and the final export. The review gallery validates 1045 unique images, including the canonical prior screenshots. The final 48-test cross-browser run is ongoing. Run the final local performance comparison and HTTP review when it finishes, then complete E. Reference, content, production build, final ESLint and TypeScript checks passed.
### E · Engineering complete, owner visual approval pending

Verified 283/283 full Chromium tests (5.2m), 48/48 additional browser tests (16 each Chromium, Firefox and WebKit, 1.9m), 23/23 content tests, 34/34 reference filenames and sizes, final lint and typecheck, 6/6 production generation plus postbuild, 12/12 static HTTP checks and 12/12 live preview route checks. All responsive and fixture evidence in C/D remains valid. Local before/after Home measurements retained 13 requests, zero CLS, identical HTML/font/image sizes and zero initial video bytes. CSS +6922 bytes, JS +559 bytes, total resource increase 0.46%. Median LCP 240→192ms mobile, 268→220ms laptop, 260→228ms ultrawide. The 15-group gallery validates 1046 image links. The full engineering report, [Final responsive review](docs/FINAL_RESPONSIVE_REVIEW.md), records the viewport matrix, page results, contrast caveat, limitations and changed files. [Gallery](artifacts/review/5b/index.html), [preview](http://127.0.0.1:4173/). The preview PID is recorded in artifacts/review/5b/preview-pid.txt. Git whitespace passes, 22 modified files and two new files, nothing staged. No content or private asset changes, real Web3Forms sends, commit, push or deployment. Actual device and assistive technology review and live inbox/Reply-To confirmation remain outstanding. Await explicit manual visual approval of Milestone 5B. Do not begin 5C.
## Milestone 5A · Modular content

### A · Content audit

Clean master at 46999b6. Prior 276/276 browser, 17/17 content and 34/34 reference evidence retained. Read handoff, architecture, design, responsive, acceptance and editing guidance. Reviewed all content modules, route generators and UI bindings. Visibility, defaults and most study routes already work. Gaps include unused experience links, documented but unrendered custom sections, fixed artwork anchors, and missing production configuration diagnostics. Next implement focused fixes and isolated content-only builds.

### B · Content integrity and wiring

Shared public identity in site.ts now drives Home, About, metadata and Contact. The selectors validate safe local media shapes, robust study completion and HTTPS links. Added build-time content audit, optional employer links and generic text sections. All 23 content cases (17 retained), reference check 34/34, lint, TypeScript and the real static build 6/6 passed. Temporary fixtures build independently in a system temp directory with a dependency junction and Webpack because Turbopack cannot resolve the external junction. The real export uses Turbopack. Expanded fixture route generation passed. Responsive fixture browser checks are in progress. Resume with artifacts/review/5a/fixtures.cjs and fixture-results.json.

### C · Isolated fixture and empty export

Recovered evidence on 24 Dec 2026. All 16 expanded sizes passed (144 measurements), restoration and invalid default fallback passed, and 12 views at native 200% zoom passed. Next requires a build parameter for an empty dynamic segment. Both static route generators now use staticStudyParams, which returns a reserved non-content slug only for empty publication sets. The postbuild finalize-export tool removes the generated not-found directories. The empty fixture built and checked zero exported study routes, no reserved HTML, and an HTTP 404 for the reserved project path. The normal Turbopack export contains only the three approved studies. Fixture working copies are removed. The final visual comparison saved 30/30 identical pixels. The original full run was interrupted at 90/276. A new full one-worker run is active in artifacts/review/5a/resume-verified.log after resolving sandbox access to installed Chromium. Next verify mixed empty/nonempty collections and record final test results.

### D · Final verification

On 24 Dec 2026 the resumed complete browser run passed 276/276 with one worker in 3.8 minutes. Installed Chromium required sandbox escalation, and the final saved result has status passed and no failed tests. Recounted 144 zero-overflow fixture measurements, 12 native zoom views and 30 exact screenshot pairs. Compared seven actual content exports with the 46999b6 baseline and verified identical public values. Both mixed empty-collection builds passed 14 HTTP checks total. Both reserved HTML and data paths returned 404, no reserved file names were present, and the opposite collection retained all its valid routes. No temporary fixture working copies remain. Prior 23/23 content tests, lint, typecheck, 34/34 references, zero audit diagnostics and successful final build/postbuild are valid for the unchanged code.

### E · Handover

See [5A engineering report](docs/MODULAR_CONTENT_REVIEW.md), [editing guide](docs/EDIT_CONTENT.md), [content architecture](docs/CONTENT_ARCHITECTURE.md) and [gallery](artifacts/review/5a/index.html). Gallery references 135 images. Final suite evidence is artifacts/review/5a/resume-verified.log and resume-verified-results/.last-run.json. Mixed tests are in mixed-results.json and fixture evidence in fixture-results.json. Git whitespace check passed, 24 modified and six new files, nothing staged. Static preview is running on http://127.0.0.1:4173/ with verified four public routes and two reserved 404s. The specific preview PID is saved in artifacts/review/5a/preview-pid.txt. Stop that server before running the next browser suite. Wait for owner approval of 5A and authorization of 5B. Individual live receipt and Reply-To are unconfirmed. No stage, commit, push, deployment or subsequent milestone.

## Milestone 4D · Cinematic Splash Screen

### A · References and plan

Clean master, 17/17 content, 246 existing browser cases and 31/31 previously indexed files. Read the three Splash-Screen assets as data. The 1920×1080 MP4, HTML and supplied React implementation agree on 1.65s. The existing Inter 700 has identical measured a, n and k advances and ink heights to the preview subset. Use the root layout, its local font and a non-interactive CSS overlay with a pre-paint session gate. No reference script execution or runtime MP4. See artifacts/review/4d for initial frames, hashes and baseline. Next adapt the wordmark timeline and verify the export.

### B · Initial implementation

Added src/components/AnkanSplash.tsx and AnkanSplash.module.css, mounted in src/app/layout.tsx and bound text to src/content/site.ts. Adapted slash, masks, punctuation and transition with CSS using local Inter. A parse-time gate marks the session before playback. Blocked storage, disabled script or reduced motion bypass the layer. Input dismisses it. Indexed three assets in docs/reference-index.json and docs/REFERENCES.md and updated the roadmap. Reference check 34/34, initial build 6/6. Check animation timing against the watchdog, responsive centering and the final fade before C.

### C · Responsive calibration

The first timeout could trim the dissolve while scripts were loading. Aligned the safety timer with the first rendered frame and retained the fallback. Matched the dot's independent spring and compensated for the diagonal ink overhang. The static export rendered all 30 measured sizes without clipping or horizontal spill. Maximum ink offsets were 0.5px horizontal and 1px vertical. All three timeline captures ended at 1.65s and three native 200% zoom views passed. Stored primary stages, zoom and performance samples in artifacts/review/4d. First targeted run 29/30 due to fractional rounding of a computed 300ms end time. Normalize that derived value to nine decimal places and check all 276 cases.

### D · Regression recovery

Added tests/e2e/splash.spec.ts and retained all 246 original cases. Home, About and Experience captures now wait for dismissal. The first partial suite found canceled animation promises and delayed-font shifts. Reserved Inter glyph advances, with zero shifts at all three delayed-font sizes after correction. The next full run in verified-full.log passed 275/276. The CSS visibility step finished without the expected animationend mark on one run. Anchored the 1700ms watchdog to the actual CSS startTime and added an explicit hidden-property check in addition to visual dismissal and exact elapsedTime. Resume with release-build.log, repeat.log and the next single-worker full run. Keep delivery pending.

### D · Verification complete

The final single-worker suite passed 276/276 in 4.3 minutes with no skips. All 246 prior tests remain and 30 cover the splash. The timing test also passed five independent runs. Lint, typecheck, 17/17 content, 34/34 reference checks, 6/6 static build, 30/30 pixel pairs, 30-size splash audit, native zoom, safe-area, delayed-font and no-script checks passed. Nine fresh loads had zero CLS. The first 4D export's nine-pixel monitor form difference did not recur in the final export. Use release-full.log and release-full-results/.last-run.json for recovery.

### E · Engineering handover

[Report and changed paths](docs/SPLASH_REVIEW.md) · [Gallery](artifacts/review/4d/index.html) · [Local review](http://localhost:3000/). Open a fresh independent tab to review the intro once. The local gallery contains 109 unique images and three recordings. 13 modified and four new files, clean whitespace and no staged changes. The production domain https://techlead-ankan.in is recorded for future work only. 5A, 5B, 5C, 6 and 7 remain pending. Stop at owner visual approval of 4D. 4C live receipt and Reply-To still require owner confirmation.

## Milestone 4C · Web3Forms

### A · Baseline and provider contract

Owner approved 4B at fc81726 and authorized integration with mocked tests only. Clean master, Node 24.7.0, Next 16.5.3. Reviewed brief, repository guidance, responsive rules, Contact implementation and both message references. Baseline 31/31 assets, 16/16 content checks, 234 browser tests listed and previous 234 passes saved. Web3Forms documents HTTPS POST, email as Reply-To, subject, from_name, botcheck and optional free hCaptcha. Defer CAPTCHA pending owner review. Only tracking files and ignored artifacts/review/4c at A. Next configure the public build value and typed submission helper.

### B · Configuration and transport

Added blank .env.example, owner-supplied value in ignored .env.local (checked with git check-ignore and status), src/components/sections/submitMessage.ts and copy/limits in src/content/contact.ts. Explicit JSON allowlist, 15s abort, strict acceptance, no retry. Build and browser verification pending. Next wire accessible states and verify missing configuration.

### C · UI and fallback

Contact.tsx and Contact.module.css keep the disclosure and email path. Added native required/maxlength constraints, inline errors, visible processing notice, live status, botcheck, read-only pending draft and request guard. A process-only blank key override produced 6/6 targets. Ignored unconfigured.cjs verified the hydrated disabled state, email link and zero requests on 390 and 1440. Next rebuild with local configuration, mock all provider cases and inspect views.

### D · Mock and responsive verification

Updated tests/e2e/contact.spec.ts and tools/content.test.mjs. Added tests/e2e/message.spec.ts. Initial targeted run 34/35. Disabling focused Send lost Escape after timeout. Moved focus to the live status before disabling and asserted focus. Rebuilt and passed all 12 submission tests. At 390×844 recovered the 21px extra idle scroll by adjusting the first gap and bottom padding. final/matrix.json records 96 checks across all 16 sizes with zero overflow and >12px final clearance. Full one-worker regression in progress. Resume by inspecting full.log, comparisons and zoom in artifacts/review/4c before E.

### E · Final verification and recovery

[Engineering report](docs/MESSAGE_FORM_REVIEW.md) lists all 16 Git-visible paths, setup, build steps, limitations and the owner-only live check. [Contact](http://localhost:3000/#contact) and the three study pages returned 200. [Local gallery](artifacts/review/4c/index.html) contains 101 decoded images. Direct browser captures replaced six blank zoom frames and were visually checked. Chromium native 200% passed three sizes. All 24 prior page captures and three Contact overviews matched with corresponding motion preferences.

References 31/31, content 17/17, lint and typecheck passed. Build 6/6, including all three static studies. Full one-worker suite 246/246 in 3.6 minutes. The saved full.log and full-results/.last-run.json confirm completion despite interruption. Whitespace clean, 12 modified and four new files, nothing staged. No live requests. Dashboard, receipt, Reply-To and physical devices unverified. Resume at owner review using the report and existing evidence. Keep the configured build and private local files intact.

## Milestone 4B Contact

### 4B A · 22 Dec 2026

Owner approved 4A, clean master 8da373f. Node 24.7, Next 16.5.3. Reviewed guidance, reference index, content and navigation. Under `../Reference/Contact Page/`, `Contact-Desktop-v2.png` and `Message-Form-Desktop.png` are 2400×1440. `Contact-Mobile.png` and `Message-Form-Mobile.png` are 1170×2532 at 3×. Interpolate laptop. No standalone cable. Package just the approved cable artwork. Public email blank, asked owner. Social destinations supplied. Keep Send disabled, reserve Web3Forms for 4C. Only both tracking files and ignored evidence changed.

31/31 references and 14/14 content passed, 211 cases listed and saved 4A run passed. Existing six-target export inspected, 24 before captures saved. Implement Contact, its local message fields and active ruler, then verify the preview.

### 4B B · 22 Dec 2026

Implemented Contact.tsx, Contact.module.css, section registry, content/contact.ts, SectionRuler.tsx and its CSS. Used the isolated cable and shadow in public/media/contact-cable.webp. Owner confirmed public email. Native disclosure supports the local fields with disabled submission. Direct email and both configured profiles are independent. Mobile All sections reveals the six existing links.

Typecheck and 6/6 build passed. Static /#contact opened at all four initial sizes. In artifacts/review/4b/initial/ the desktop status overlaps the first field and the divider crosses the form. Move the desktop notice and divider into the outer grid, compare refinements and run all viewport checks.

### 4B C · 22 Dec 2026

Contact.module.css moved the desktop notice and divider to independent grid cells. The verified email links directly with no draft fields. New tests/e2e/contact.spec.ts and tools/content.test.mjs cover the fields and fallback. Adjusted navigation, Skills, Cognizant and Inventory tests for six links, added tab stops and the end of Skills. Initial, refined and final images and measurements in artifacts/review/4b/.

32/32 views at 16 sizes showed zero horizontal overflow. 49/49 targeted tests passed. Native 200% direct entry, reload, field focus and final clearance passed for 720×450, 768×365 and 320×640. Run the complete Playwright suite with one worker, verify the static and development URLs and compare saved regressions.

### 4B D1 · 22 Dec 2026

First full attempts stopped after failures. Native lazy loading stalled document-wide image decoding in About at 768×1024 and 412×924. A diagnostic eager decode in the test helped identify inconsistent distant WebP requests on Home. The next attempt caught those in both Cognizant and Experience request checks. Restored About tests, left media assertions intact. Contact.tsx now reserves artwork dimensions in Contact.module.css, mounts the image within 240px of the viewport and includes a no-script fallback. The static Contact test verifies decoding. Logs and traces in full-results/ and complete-results/. Updated docs/ARCHITECTURE, DESIGN, EDIT_CONTENT, STACK, REFERENCES and ACCEPTANCE.

31/31 references, 16/16 content, lint, typecheck and 6/6 build passed. Full one-worker rerun underway. Inspect artifacts/review/4b/regression.log and regression-results/.last-run.json for completion before rerunning. Verify gallery, route checks, review report and Git status.

### 4B D · 22 Dec 2026

The final one-worker run generated `artifacts/review/4b/regression.log` and `regression-results/.last-run.json`. All original 211 cases and 23 new Contact cases passed in 2.9 minutes with no skips or retries. Verified all nine routes on localhost and the export. Repeated the 16-size matrix, zoom and 24 prior-view comparisons on the final build. No differences in pixels or measured prior geometry.

31/31 references, 16/16 content, lint, typecheck, build 6/6, 234/234 Playwright and git diff --check passed. Complete the review report, verify the gallery and confirm the final unstaged file list.

### 4B E · 22 Dec 2026

[Engineering report](docs/CONTACT_REVIEW.md) contains all 22 changed paths, comparison details, limitations and recovery steps. [Gallery](artifacts/review/4b/index.html) verified with 55 images and 107 local links. [Review Contact](http://localhost:3000/#contact) and open Write a message. Public email confirmed, profiles preserved and delivery disabled. Web3Forms is reserved for separate 4C authorization. No live submissions. Physical devices remain unverified.

31/31 references, 16/16 content, lint, typecheck, 6/6 static build, 234/234 Chromium, 24/24 pixel comparisons and three native zoom checks passed. Await explicit owner visual approval of 4B.

## About photo update ? 22 Dec 2026

Owner supplied the 1920?3411 JPEG at `public/media/pexels-igchandankumar-16473600.jpg`. The About section now uses this original file with accurate Vidyasagar Setu and Prinsep Ghat alt text. The existing grayscale treatment and frame layout remain. Crop position is 55% vertically on desktop and 65% on mobile. This resolves the earlier standalone photo placeholder.

Changed `src/content/about.ts` and `src/components/sections/About.module.css`. Reference check 31/31, content tests 14/14, static build 6/6 and all 17 About browser tests passed with one worker. Reviewed primary screenshots in `artifacts/review/about-photo/`. Resume with owner review of the updated About photo and the existing milestone checkpoint.

## Owner decisions

Ankan wants local Codex edits visible in the same project folder in VS Code. Retain his Contact and Message Form references. Use one Inventory flow video in Selected work and its case study. Include source, live demo and documentation options per project. Ankan will edit every section directly in code. Use static content modules for copy, skills, social handles, links, experiences, case studies, projects, ordering and theme settings. No database, admin area or sign-in.

## Milestone 4A Skills in Practice

Owner approved 3B at `a712f4c`. Scope limited to Skills. Preserve the three studies, all prior sections, 190 browser and 12 content cases. No staging, commit, push, deployment or 4B.

**Files through E** `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, `src/content/skills.ts`, `src/components/sections/index.ts`, `src/components/sections/Skills.tsx`, `src/components/sections/Skills.module.css`, `src/components/sections/skillTimeline.ts`, `tools/content.test.mjs`, `tests/e2e/cognizant.spec.ts`, `tests/e2e/navigation.spec.ts`, `tests/e2e/projects.spec.ts`, `tests/e2e/inventory.spec.ts`, `tests/e2e/skills.spec.ts`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/ACCEPTANCE.md`, `docs/REFERENCES.md`, `docs/EDIT_CONTENT.md`, `docs/SKILLS_REVIEW.md`.

### 4A A · 22 Dec 2026

Clean master, Node 24.7, Next 16.5.3. Read-only `../Reference/Skillset Page/` contains `Skills-Monitor-2560x1440.png`, `Skills-Laptop-1440x900.png`, `Skills-Mobile-390x844.png`, `Skills-Flow.svg`. SVG markup inspected as text only. No script, external fetch or event handlers. It embeds the shell, two licensed Inter fonts and a 20-second animation. Use live labels, HTML and inline SVG with that timeline, existing fonts and one ruler. Reconcile the starter groups with the illustrated stack and retain unused entries. No missing assets. Physical device measurements unavailable.

31/31 references matched. Previous saved results show 190 browser and 12 content passes. Implement Skills and activate its ruler link, then verify a working preview.

### 4A B · 22 Dec 2026

Implemented editable rows, role labels, animated inline SVG connectors, timeline, local simulated response and static text equivalent. Integrated the existing section registry and visibility scope. The reference adds HTML + CSS, groups PostgreSQL with the backend and places JavaScript before React. Preserved unused MongoDB, Git and VS Code separately.

Typecheck passed. Scoped an initially rejected CSS Modules selector and confirmed http://localhost:3000/#skills returned 200 with /Skills active at all three primary widths. Initial screenshots saved in artifacts/review/4a/initial/. Calibrate against the references, verify motion states, measure the matrix and compare prior sections.

### 4A C · 22 Dec 2026

Corrected vertically wrapped stage labels, phone rejection feedback, connector alignment, phone and tall-screen spacing. Added Skills and data cases and adapted exact active-link counts, tab order and Projects scrolling to the fifth section. Local evidence in `artifacts/review/4a/` includes initial, final, zoom, regression and recheck images and JSON.

15/15 CSS sizes at DPR 1 without horizontal overflow or page errors. Three native 200% zoom checks passed. All 41 study images matched. Projects differences limited to the ruler and a few rounded video corner pixels. Check targeted results, diagnose failures, run all tests with one worker and verify the static export and prior overviews.

### 4A D · 22 Dec 2026

Navigation, Projects and Skills targeted run passed 68/71. The three failures matched Play and Replay by substring. Required exact accessible names, then repeated lint and typecheck and ran the full suite. No removed tests or timeouts changed. Updated design, acceptance, editing, architecture and reference notes. Saved `full.log`, `full-results/.last-run.json`, `overviews.json` and `export.json`. Six of nine previous overview PNGs matched exactly. The other three had ruler-only label changes.

31/31 references, 14/14 content, lint, typecheck, 6/6 build and static route inspection passed. 211/211 Playwright tests passed in 2.3m with one worker. Git diff check clean. Verify the review URLs, geometry and gallery links, finish docs/SKILLS_REVIEW.md, then check Git and wait for owner review.

### 4A E · 22 Dec 2026

[Skills review](docs/SKILLS_REVIEW.md) lists all changes, measurements, regression differences, commands and limitations. [Gallery](artifacts/review/4a/index.html) loaded 36/36 images, all 165 local links resolved. Both the development server and static export returned 200 on all six URLs including http://localhost:3000/#skills. Projects matched all 13 previous geometry records. The unscripted ruler retains the initial Home marker. Chromium only, no physical device sign-off.

31/31 references, 14/14 content, lint, typecheck, 6/6 build, export, 211/211 browser tests with one worker, 15 viewport and three zoom checks passed. Git diff check clean. Await explicit owner visual approval of 4A.

## Milestone 3B Inventory API full case study

Owner approved 3A at `d08c099` and authorized 3B only. Wild By Nature is already implemented. Preserve both Experience studies, the About placeholder, 2B.1 rules and existing 166 browser cases. No staging, commit, push, deployment or 4A.

**Files through E** `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, `src/content/types.ts`, `src/content/projects.ts`, `src/content/selectors.ts`, `src/app/projects/[slug]/page.tsx`, `src/components/usePageSearch.ts`, `src/components/SectionRuler.tsx`, `src/components/StudyBack.tsx`, `src/components/CaseStudy.tsx`, `src/components/ProjectLinks.tsx`, `src/components/ProjectStudy.tsx`, `src/components/ProjectSelector.tsx`, `src/components/sections/SelectedWork.tsx`, `src/components/sections/SelectedWork.module.css`, `src/components/ProjectPreview.module.css`, `src/components/ProjectStudy.module.css`, `src/components/ProjectPreview.tsx`, `src/components/PreviewPlayer.module.css`, `tools/content.test.mjs`, `tests/e2e/projects.spec.ts`, `tests/e2e/inventory.spec.ts`, `docs/ARCHITECTURE.md`, `docs/EDIT_CONTENT.md`, `docs/REFERENCES.md`, `docs/INVENTORY_API_REVIEW.md`.

### 3B A · 22 Dec 2026

Started clean on master with 3A and Wild By Nature committed. Read the owner brief, repository instructions, acceptance, responsive audit, installed Next static route guidance, current source and prior review. Inspected all three approved detail PNGs (including 390×1180), 12 local clip frames and the shared 678,194-byte MP4. At 4s zero price fails before a write. The example changes the price to ₹24,000, keeps stock zero and shows 201 at 17.5s. No independent backend source or configured URLs. Keep this a demonstrated example.

31/31 reference names and sizes matched. Source and runtime SHA-256 match. Prior 166/166 Chromium tests. Implement B with shared publication checks, static route, overview action, content, return focus and ruler state.

### 3B B · 22 Dec 2026

Connected Inventory through projectOptions, hasPublicStudy and studyParams. Added the project route, metadata, project template, shared study return and notes, validated links and a native overview action. Return links and the project ruler restore the slug and retain unrelated query data with scripting. Made the demonstration wording editable, retaining the owner’s challenge and result. No ID or new endpoint claim.

Reviewed wiring and content against the three supplied references. Build awaits the detail player mode and CSS. Implement C, export and measure the detail and overview at normal and native 200% zoom.

### 3B C · 22 Dec 2026

Reused ProjectPreview, the existing MP4 and WebP. Added an external control strip so diagram labels remain visible, with the same focus-contained Expand action. Fixed the first CSS Modules build error by scoping the video selector. Refined the overview action spacing, detail note wrapping and desktop media placement against the supplied 422 frame. No replacement links, extra media file or new dependencies. Updated the old 404 check to test the two unavailable projects and unknown paths.

Static export passed. All 15 views at DPR 1 had zero horizontal overflow. Mobile full scroll is 1180px at 390px width. Native 200% zoom passed at 720×450, 768×365 and 320×640. Evidence in artifacts/review/3b/. Run focused and full verification in D, resolve defects and record comparison results.

### 3B D · 22 Dec 2026

The first targeted run passed 21/23. Hid an inert no-script Replay button. Isolated simulated autoplay denial from the independent media network failure because the rejected play prevented that request. All nine targeted repetitions passed. Updated architecture, editing and reference guides. Checked localhost, return, selection, focus and playback. Both Experience studies matched 26/26 saved screen pairs and nine primary Home, About and Experience captures were byte-identical. Selected Work now includes the live study action. Preserve the old 3A baselines.

31/31 references, 12/12 content tests, lint, typecheck, 6/6 static generation, 190/190 Chromium tests with one worker and git diff --check passed. Finish E by checking the local gallery, report and working tree, then await owner review.

### 3B E · 22 Dec 2026

Open the [engineering report](docs/INVENTORY_API_REVIEW.md), [gallery](artifacts/review/3b/index.html) and [live study](http://localhost:3000/projects/inventory-api/). The gallery loaded 35 images and all 94 local links resolved. The study and overview use one verified MP4. All 15 viewport measurements had zero horizontal overflow, and the three native 200% zoom checks passed. Chromium emulation only. No verified public project links or independent backend source. Refer to the clip as a demonstration. The mobile full scroll measures 1180px at 390px width. 19 modified files, 7 untracked, no staged paths.

31/31 references, 12/12 content, lint, typecheck, 6/6 static generation, 190/190 Chromium tests, 26/26 study comparisons, 9/9 primary overview matches and git diff --check passed. Await explicit owner visual approval of 3B.

## Wild By Nature Global Private Limited · Experience case study

### Wild By Nature · A · 22 Dec 2026

Owner requested the dedicated Experience page and full Wild card link before 3B. Preserve the existing 3A tree on master c7f217c. Both tracking files updated. Checked 31/31 references, existing routes, Next guidance, Cognizant views, owner draft and 12 frames from the 1600×960 20s mentor film. Use this as a sample profile lookup, separate from the four approved implementation notes. No Wild-specific layout PNG. Reuse the 3A baseline and Cognizant template. Next wire the media, card and route, then review layouts and run regression.

### Wild By Nature · B · 22 Dec 2026

Published the Wild study in src/content/experience.ts with companyName, cardLink and the sample mentor caption. Updated src/content/types.ts, src/app/experience/[slug]/page.tsx, src/components/CaseStudy.tsx and its module CSS, src/components/sections/Experience.tsx and its module CSS. Added public/media/Wild-By-Nature-Mentor-Flow.mp4 and .webp. Adjusted tools/content.test.mjs and tests/e2e/{experience,cognizant}.spec.ts, added tests/e2e/wild-by-nature.spec.ts. The static route built. All 14 saved layouts in artifacts/review/wild/calibration/ had zero horizontal overflow and at least 21px of final clearance. Verify full.log, review prior views and 200% zoom, then record the handover.

### Wild By Nature · C · 22 Dec 2026

Open the [case study](http://localhost:3000/experience/wild-by-nature/), [Experience](http://localhost:3000/#experience) and [20-image gallery](artifacts/review/wild/index.html). Reused the existing four owner sections and abbreviated overview name. The full name appears in the detail and metadata. The dedicated video shows a sample mentor lookup. A native link covers the copy, arrow and card gutters. Its sibling video button remains independent. Updated docs/EDIT_CONTENT.md and both tracking files in addition to B.

Node 24.7.0. Reference check 31/31, content tests 11/11, npm run lint, npm run typecheck, npm run build (5/5 including both static Experience routes), npm run test:e2e -- --workers=1 (166/166, 18 new, 1.7 minutes) and git diff --check passed. Reference, runtime and exported MP4 SHA-256 98DD5F802554CB65CD9CC5F3F01C60E0862109A23C52A2A10684E95E9E296F4D. Localhost returned 200. Touch checks verified card, arrow, return and concurrent previews.

Evidence in artifacts/review/wild/ includes full.log, full-results/.last-run.json, localhost.json, calibration/measurements.json and regression.json. Full 390px view is 1532px tall. At native 200% the first capture had not scrolled to the end. Rechecked after confirming viewport and scroll position in zoom-verified/log.json. All three sizes had zero horizontal overflow and at least 22px ruler clearance. Chromium emulation only. 36/37 comparisons were exact including all 12 Experience and 13 Cognizant pairs. Two pixels in the 1366×768 Projects video corner varied by at most 4/255. All nine primary overview test captures were byte-identical. Preserve the original 3A evidence. Wait for visual review of the study and 3A before any further authorized work.

## Milestone 3A Selected Work

Owner approved and closed 2C. Started on clean master at `c7f217c`. The Wild study was unpublished during 3A and subsequently added by owner request above. Keep the 2B.1 review rules, About placeholder and independent overview motion. No staging, commit, push or deployment.

**Files through E** `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, `src/content/projects.ts`, `src/content/selectors.ts`, `src/components/sections/SelectedWork.tsx`, `src/components/sections/SelectedWork.module.css`, `src/components/ProjectSelector.tsx`, `src/components/usePageSearch.ts`, `src/components/SectionAction.tsx`, `src/components/SectionRuler.tsx`, `src/components/sections/Home.tsx`, `src/components/sections/index.ts`, `src/components/PreviewPlayer.tsx`, `src/components/PreviewPlayer.module.css`, `src/components/ProjectPreview.tsx`, `src/components/ProjectPreview.module.css`, `public/media/Inventory-API-Flow.mp4`, `public/media/Inventory-API-Flow.webp`, `tests/e2e/about.spec.ts`, `tests/e2e/cognizant.spec.ts`, `tests/e2e/experience.spec.ts`, `tests/e2e/home.spec.ts`, `tests/e2e/navigation.spec.ts`, `playwright.config.ts`, `tools/content.test.mjs`, `tests/e2e/projects.spec.ts`, `docs/ARCHITECTURE.md`, `docs/EDIT_CONTENT.md`, `docs/SELECTED_WORK_REVIEW.md`. Local evidence in `artifacts/review/3a/` stays ignored.

### 3A A · 22 Dec 2026

Confirmed root, clean Git state, Node 24.7.0, existing lockfile, handover, register, content, Next guidance, source and tests. Inspected all three Selected Work PNGs and 12 local video frames. The 20s 1440×960 clip shows 422 at 4s before a write, correction around 7s, validation at 11s and 201 by 15.5s. POST /products appears in the artwork, no route implementation supplied. No Task or NexChat previews or verified URLs.

31/31 references matched. Reuse the 2C baseline of 9 content tests, 124 browser tests, 36 section and 13 study viewport captures. Implement B with typed selection, links, query state, CTA and registry. Then finish C media and D calibration before full E verification.

### 3A B · 22 Dec 2026

Added server-side filtering of visible projects, public links and no-script content. Added a vertical keyboard tab list, query and history subscription, section anchors preserving search state, Home CTA and Projects registry. Inventory detail explicitly unpublished. No new route.

Source wiring reviewed. Existing URLs are blank and the last two projects have no media. Initial export awaits ProjectPreview. Finish C with the verified Inventory MP4, poster, expandable player and playback checks.

### 3A C · 22 Dec 2026

Reused PreviewPlayer and PlaybackScope, added replay and an in-place expanded dialog with isolated background, trap and focus return. One 20s source-matched MP4 and 17.5s 201 poster. Existing studyMedia inheritance retained without a case-study route. Corrected two first-build typing issues in dialog ancestor traversal and ruler search.

Build and lint passed after initial edits. Local browser confirmed direct NexChat made no preview request. Inventory advanced 0.490→0.896s through expansion. Back/Forward preserved the unrelated query. First comparisons caught a selected arrow angle and secondary stack alignment issue. Refine D, then capture normal and expanded views, measure 200% zoom and compare the approved baseline.

### 3A D · 22 Dec 2026

Refined the active arrow, heading, media position and stack alignment. Moved expanded controls above the whole diagram. Added fixture coverage and trace retention, updated ruler counts, fragment scrolling and screenshot paths to protect 2C evidence. Reviewed 13 final DPR 1 screenshots in artifacts/review/3a/final/ with 17.5s 201 frame. 320×640 scrolls to 750px. 390×844, 1440×900 and 2560×1440 frames measure 342×228, 769×512 and 1362×908.

Static export passed. Zero page overflow and ≥25px clearance after scrolling. Native 200% at 720×450, 768×365 and 320×640 passed. 42/49 prior views identical. Six tiny ruler raster differences and three pixels in one Experience frame, see regression.json. Finish E by exercising navigation, keyboard, mobile, video and dialog states. Run all checks on a fresh export and document results.

### 3A E · 22 Dec 2026

Recovered after D. The incomplete full.log had 8 of 148 passes and no final status. Before interruption, two focused test issues were diagnosed as reload focus and the autoplay rejection fixture. Corrected coverage passed 9/9 repetitions. Preserved the traces and partial run. The resumed verification required no implementation edits.

Node 24.7.0, 31/31 references, 11/11 content, ESLint, TypeScript, production static export and git diff --check passed. All 148 Chromium tests passed with one worker in 1.4 minutes, including all 124 prior cases and 24 Projects cases. No failures or skips. Source, public and exported MP4 hashes match. Verified all four project URLs on localhost:3000, plus earlier routes. Playback advanced through expansion and collapse and held during pause.

Checked 13 normal and three native 200% zoom records. Independently recounted the saved 49 pixel comparisons. All 13 Cognizant and 29 overview views matched exactly. Differences were confined to six rulers and three pixels in one Experience frame. No physical device check. See [report](docs/SELECTED_WORK_REVIEW.md) and [gallery](artifacts/review/3a/index.html) for locations, commands, differences, missing URLs and text-only Task Management API and NexChat. Review files include resume-full.log, resume-full-results/.last-run.json, audit.json and localhost.json. 18 modified and 11 untracked, nothing staged. Wait for manual approval of 3A. No authorization for 3B.

## Recovery

Check Git and docs/ADVANCED_SEO_REVIEW.md first. Preserve the unstaged implementation. Inspect artifacts/review/5c/regression-results/.last-run.json and compat-results/.last-run.json. Use npm run preview locally if port 4173 is free. Await owner approval of 5C and explicit next authorization.

## Inputs to resolve before affected reviews

- The owner-selected Kolkata JPEG and isolated cable artwork are integrated. Keep the reference images private. Inter ships locally with the OFL notice.
- Compare Experience roles, study copy and skill groups with the screenshots before changing factual content. Verify public project links and endpoint examples. Hide missing links. Keep one Inventory URL in both views.
- Direct email uses the confirmed public address. Web3Forms routes through the dashboard. See docs/MESSAGE_FORM_REVIEW.md for configuration and delivery checks.

Keep credentials, tokens and private contact messages out of this log.
