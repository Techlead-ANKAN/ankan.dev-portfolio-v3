# Development progress · Portfolio V3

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

## Milestone register

Read [AI_HANDOVER.md](AI_HANDOVER.md) and [AGENTS.md](AGENTS.md) when resuming. Each row is a separate scope. “None” under files means no files created or modified for that milestone. Verification records actual checks only. Owner approval is separate. For an interrupted row, first check its latest session entry and changed paths against disk, then continue from the first unfinished task. Update both logs at meaningful checkpoints, including before a pause. Record partial work, commands, results, capture paths, unresolved issues and the precise next step. Preserve the history below.

| Milestone | Status | Completed | Remaining | Files changed | Verification | Known issues | Next action or resume point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 · Workspace audit | Verified and approved | Workspace, Git, tools, media map and content | None | DEVELOPMENT_PROGRESS.md, AI_HANDOVER.md | 29/29 references and 7/7 tests | Later artwork and copy decisions below | Preserve the audit as history |
| 1A · Foundation and design system | Verified and approved | A static foundation, B design system, C layout and browser verification | None | See 1A checkpoint paths below and both tracking files | 29/29 references, 7/7 content tests, lint, typecheck, static build and 10/10 Chromium tests passed | No 1A blocker | Approved at `9fa629e`. Preserve existing foundation checks. |
| 1B · Homepage and layered illustration | Approved at `8c8731d` | A, B and C1–C4 complete | None | Both logs and checkpoint files below | 29/29 references, 7/7 content tests, lint, typecheck, static export, 30/30 Chromium tests, three primary visual comparisons and git diff --check passed | Vector material and type rasterization differences remain. Projects destination and navigation ruler deferred | Preserve approved composition in 1C. |
| 1C · Navigation and homepage verification | Approved at `6ca451d` | A–D complete, ruler, interaction, calibration and production review | None | Both logs and 1C files below | 29/29 references, 7/7 content tests, lint, typecheck, static build, 47/47 Chromium tests and git diff --check passed | Home only. Other sections tested in fixtures. Visual differences in C. Projects CTA has no live target | Retain regression evidence in artifacts/review/1c. |
| 2A · About | Approved for progression at `c3a0160`, photo pending | A–E recorded below | Approved photo, crop verification and owner review | Both logs and 2A files below | 29/29 references unchanged, 7/7 content and 64/64 Chromium tests passed, lint, typecheck, export and whitespace checks passed | Missing standalone Howrah Bridge photo. Placeholder only | Keep the placeholder until the approved original is available. |
| 2B · Experience | Approved | A–F recorded below | None | Both logs and 2B files below | 31/31 references unchanged, 7/7 content and 84/84 Chromium tests passed. Static build, lint, typecheck, whitespace and six regression image comparisons passed | Owner copy differs from references. Study links pending. About photo still missing | Approved with 2B.1. |
| 2B.1 · Responsive refinement and playback | Approved | A–G documented below | None | Both logs and checkpoint list | 31/31 references, 7/7 content, lint, typecheck, static build and 101/101 Chromium tests passed. After restoring the marker assertion and saving the focus checks, one repeat hit a worker memory failure and tap timeout (99/101). Full rerun passed with one worker and process-local memory limits. No skips. No staging or deployment | Missing About photo. Browser evidence only | Apply permanent standards to 2C and later milestones. |
| 2C · Cognizant case study | Approved and closed | A–E recorded below | None | See 2C files and engineering report | 31/31 references, 9/9 content, lint, typecheck, production export, 124/124 Chromium tests, 36/36 unchanged screenshot pairs and whitespace checks passed. | Browser evidence only. About photo missing, Wild study reserved | Approved at c7f217c. Preserve this baseline. |
| 3A · Selected Work | Approved at d08c099 | A–E below | None | See 3A files and report | 31/31 references, 11/11 content, lint, typecheck, export, 148/148 Chromium, 13 viewports, 3 zoom sizes and whitespace passed | URLs and two previews missing. Seven small pixel differences documented | Preserve the approved layout and behavior. |
| Wild By Nature · Experience study | Engineering verified | A–C below | Manual visual review | See B and C | 31/31 references, 11/11 content, lint, typecheck, export, 166/166 Chromium tests and whitespace passed | Chromium only. No separate Wild layout PNG | Review the study. Leave 3B pending. |
| 3B · Inventory API case study | Approved at a712f4c | Through E below | Preserve approved behavior. | See 3B files | 31/31 references, 12/12 content, lint, typecheck, 6/6 static generation, 190/190 Chromium tests, 26/26 study comparisons, 9/9 primary overview matches and git diff --check passed. | No API source or public links | Preserve approved behavior. |
| 4A · Skills in Practice | Approved at 8da373f | Through E below | Preserve Skills and prior sections. | See 4A files | 31/31 references, 14/14 content, lint, typecheck, 6/6 build, export, 211/211 browser tests with one worker, 15 viewport and three zoom checks passed. Git diff check clean. | Physical devices unverified | Preserve Skills and prior sections. |
| 4B · Contact | Approved at fc81726 | Through E below | Preserve approved layout. | See checkpoints | 31/31 references, 16/16 content, lint, typecheck, 6/6 static build, 234/234 Chromium, 24/24 pixel comparisons and three native zoom checks passed. | Delivery disabled | Preserve approved layout. |
| 4C · Message form | Owner approved at 986f8d7 | A–E above | Receipt and Reply-To checks | See [report](docs/MESSAGE_FORM_REVIEW.md) | 31/31 references, 17/17 content, lint, types, 6/6 build, 246/246 browser, 96 responsive and three zoom checks, whitespace clean | Live delivery pending | Preserve verified behavior. |
| 4D · Cinematic Splash Screen | Owner approved at 46999b6 | A–E above | Physical device checks unconfirmed | See [4D report](docs/SPLASH_REVIEW.md) | 34/34 references, 17/17 content, lint, types, 6/6 build, 276/276 browser, 30 size and 30 pixel checks, native zoom, whitespace clean | Physical devices unverified | Preserve verified behavior. |
| 5A · Modular Content Verification | Engineering verified, committed at 9b8785c | A–E above | Physical and live checks unconfirmed | See [5A report](docs/MODULAR_CONTENT_REVIEW.md) | 34/34 references, 23/23 content, lint, types, 6/6 build, 276/276 browser, 144 fixture views, 12 native zoom views, 30/30 exact comparisons, 14/14 mixed export HTTP checks, whitespace clean | Physical devices and live delivery unconfirmed | Preserve verified behavior. |
| 5B · Final Responsive Refinement | Engineering verified; owner review pending | A–E | Manual visual approval, physical-device and screen-reader review | See [5B report](docs/FINAL_RESPONSIVE_REVIEW.md) | 283/283 full browser, 48/48 compatibility, 23/23 content, 34/34 references, 543 Chromium and 272 cross-engine measurements, 1576 resize probes, 120 native zoom, 225 fixture and 12 fixture zoom, 29/30 exact visual comparisons, lint, types, build, 12 HTTP and whitespace checks passed | Physical devices, assistive technology, live inbox and Reply-To unconfirmed | Review [gallery](artifacts/review/5b/index.html) and authorize 5C only after approval. |
| 5C - Advanced SEO | Engineering verified | A-E | Owner visual review | See [report](docs/ADVANCED_SEO_REVIEW.md) | 4 static pages, 283 browser, 48 compatibility, 23 content, 4 SEO tests, 8 Lighthouse audits | Live registration and field verification pending | Await owner review. |
| 6 · Complete QA and Performance Optimization | Pending | None | Lint, types, content, browser, static build, routes, motion, accessibility and performance | None | Not run | Requires implemented app and verified content | Run the acceptance suite and serve the export locally for direct-link and failure checks. |
| 7 · Production Deployment, Domain Configuration and Search Engine Registration | Pending | None | Hosting, domain, launch, search registration, smoke tests and rollback | None | Not run | Explicit production access and approval required | After 6, verify release authorization and plan for https://techlead-ankan.in. |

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

## Milestone 2C Cognizant

Owner approved 2B and 2B.1 on mobile, laptop and monitor. Clean baseline master at `14ede27`. Keep the permanent 2B.1 review rules, pending About photo and independent overview motion. Preserve private inputs. No staging, commit, push or deployment.

**Files through D** `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, `src/content/experience.ts`, `src/content/types.ts`, `src/content/selectors.ts`, `src/app/experience/[slug]/page.tsx`, `src/app/layout.module.css`, `src/components/CaseStudy.tsx`, `src/components/SectionRuler.tsx`, `src/components/sections/Experience.tsx`, `src/components/sections/Experience.module.css`, `src/components/PlaybackScope.tsx`, `src/components/PreviewPlayer.tsx`, `src/components/CaseStudy.module.css`, `src/components/StudyMotion.tsx`, `public/media/Cognizant-Claim-Routing.mp4`, `public/media/Cognizant-Claim-Routing.webp`, `tests/e2e/about.spec.ts`, `tests/e2e/home.spec.ts`, `tests/e2e/experience.spec.ts`, `tests/e2e/navigation.spec.ts`, `tests/e2e/cognizant.spec.ts`, `tools/content.test.mjs`. Local evidence in `artifacts/review/2c/` stays ignored.

### 2C A · 22 Dec 2026

Verified repository root and clean commit, instructions, register, current sources and three private reference images. Local frame inspection shows ₹1,00,000 adjuster approval at 4.4s and ₹1,25,000 manager review, correction, resubmission at 14.45s and resolution. Wild footage shows a mentor profile lookup via API and database, not evidence for the PHP to MERN migration, payments or admin features. Retain the approved Full Stack Web Developer role and reserve that detail.

31/31 references, baseline export and 36 before captures passed. Both overview clips advanced on all 12 Experience visits. Implement B with a shared publication rule, typed study and static route, independent arrow and active ruler.

### 2C B · 22 Dec 2026

Added opt-in publication, static parameters, metadata, server-rendered overview link, focusable Experience return target and fixed Experience location for the shared ruler. Moved the existing visibility logic into PlaybackScope. Added the reference heading and case data to the typed study, retaining the owner role, dates, summary and approval wording.

Source wiring reviewed. Build awaits the study stylesheet and StudyMotion component. Finish C with the verified detail MP4 and poster, vertical flow, layout and initial export.

### 2C C · 22 Dec 2026

Added one hash-matched 1296×766 MP4, 14.45s WebP poster and synchronized vertical diagram. The study uses independent figure visibility and the same player as the overview.

First production export passed with only Cognizant generated. All 13 initial captures had zero horizontal overflow and Experience active. Return focus landed on #experience. Lint flags the native root return link. Initial mobile page height 1398px, short laptops scroll 9px and 4px. Calibrate D against the reference, address native link lint, test the boundaries and capture the revised export.

### 2C D · 22 Dec 2026

Calibrated the 39/56 desktop columns, bounded 1296:766 frame and short-height spacing. The 390×844 scroll capture is 1359px tall, the 390×1360 page fits and the last line clears the ruler by 24px or more. Used the reference captions and retained original descriptions. Kept one native return anchor with a local lint exception for fragment focus. Retained 101 checks, updated the single published link, tab order and capture directory. Added routing, playback, correction, boundary, safe area and layout coverage.

31 references, 9 content tests, lint, typecheck, export and first 123 Chromium checks passed. Verified 200% zoom and real tab suspension. Pixel comparisons found a fragment outline on Experience. Limited the fix to its noninteractive root, retained control rings and added a safe area test. Run E on the final export, verify all 124 checks and 36 pixel comparisons, confirm preview and complete the report.

### 2C E · 22 Dec 2026 · Verification and recovery

31/31 references, 9/9 content, lint, typecheck, production export, 124/124 Chromium tests, 36/36 unchanged screenshot pairs and whitespace checks passed. Final one-worker browser run took 57.2s with zero failures or skips. The fresh export contains only the Cognizant study. Its HTML matched the Playwright static server response. Reconfirmed the local development preview and all three runtime MP4 hashes. Reused the 13 measured sizes, native 200% zoom checks and the real background-tab log. The noninteractive fragment outline was corrected before the final pixel comparisons.

The interrupted session left the earlier 123/124 result. Preserved its error context under `artifacts/review/2c/recovery/interrupted-results/`. The link had resolved and stalled before click. Earlier Chromium resource errors make memory pressure plausible, but the saved log cannot establish a single cause. The existing diagnostic checks for location, viewport and player state passed 5/5 isolated runs and the entire suite without increasing timeouts or forcing interaction. Recovery required no application edits.

Additional files include `docs/ARCHITECTURE.md`, `docs/EDIT_CONTENT.md`, `docs/REFERENCES.md`, [docs/COGNIZANT_REVIEW.md](docs/COGNIZANT_REVIEW.md) and both tracking files. See the report for exact paths, responsive measurements and limitations. Final logs in `artifacts/review/2c/recovery/` are ignored. Standalone About photo outstanding. Wild By Nature detail remains unpublished pending reconciliation of the mentor demo and commerce narrative.

Wait for explicit owner visual approval of 2C. No staging, commit, push, deployment or 3A.

## Milestone 2B.1 responsive corrections

Master at `c3a0160` with pre-existing uncommitted 2B and owner edits. Preserve prior work, all 31 references, earlier captures and the About placeholder.

**Cumulative changed files** `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `tests/e2e/home.spec.ts`, `tests/e2e/about.spec.ts`, `tests/e2e/experience.spec.ts`, `src/content/theme.css`, `src/components/sections/Home.module.css`, `src/components/sections/About.module.css`, `src/components/sections/Experience.module.css`, `src/components/sections/Experience.tsx`, `src/components/PreviewPlayer.tsx`, `src/content/experience.ts`, `docs/REFERENCES.md`, `public/media/Experience-Wild-By-Nature-Motion.mp4`, `public/media/Experience-Wild-By-Nature-Motion.webp`, `src/app/globals.css`, `tests/e2e/navigation.spec.ts`, `AGENTS.md`, `docs/DESIGN.md`, `docs/ACCEPTANCE.md`, `docs/ARCHITECTURE.md`, `docs/RESPONSIVE_AUDIT.md`. Review output in `artifacts/review/2b.1/` is ignored.

### 2B.1 A

Read owner specification and required docs, source, registry, Next guide, test suites and dependency inventory. Owner WebPs were unavailable, so used supplied descriptions and local export. Redirected baseline captures before running unchanged assertions. Baseline records in before/measurements.json and 36 viewport PNGs cover all 12 CSS sizes, default 100% Chromium zoom, DPR 1.

31/31 references, 7/7 content, lint, typecheck and export passed. 83/84 baseline browser tests passed, 0 skipped. The temporary navigation fixture sometimes found three links instead of six (2/3 passed on isolated repeat). Audit causes in B and retain the fixture assertion.

### 2B.1 B

Inspected every baseline at the three primary sizes and nine supplementary sizes. Width-only plate and heading calculations, independent About frame height, unbounded desktop video widths and 8px second-row top padding cause the main issues. At 1440×700, initial ruler clearance for Home, About and Experience was +3, −63 and −75px. At 1536×730 it was +1, −70 and −90px. Phone About and the 1024px desktop layout have usable proportions. Preserve the approved palette, illustration, dates and body copy.

No baseline horizontal overflow. Measurements confirmed a shortage of vertical space and weak mobile separation. Implement C using section-specific width and height limits and independent mobile spacing.

### 2B.1 C

Introduced dynamic viewport and usable-height tokens. Home balances the name and plate artwork separately. About centers the columns and caps the frame by height. Experience uses taller mobile divider gaps and independently bounded desktop frames. Keep natural scrolling for short screens.

Production build and 36 preliminary geometry checks passed for width. At 1440×700 About now clears the ruler by 56px. Final tuning and target assertions pending. Continue D with section-level visibility, explicit independent user intent and exact supplied filenames.

### 2B.1 D

Replaced selection and per-entry observers with shared section and document visibility and independent play, pause and automatic states. Removed the employer label toggle. Renamed only the two untracked 2B production Wild copies to the supplied hyphenated stem. Only two URL literals changed in the owner's module. The Mentor Flow URL is reserved for future detail despite the different existing architecture description. No detail media shipped.

Fixed a local visible selector name collision caught by the build. Rebuilt and verified concurrent playback in Chromium at 390×844 (both 0.539→1.097s). On return the paused clip stayed at 1.171s and the other resumed. Continue E with production regression tests, real zoom and full before/after evidence.

### 2B.1 E

Reviewed all 36 before and 36 after views at DPR 1. Updated measured frame targets, tested scroll end and added 8px of room for focus outlines. Wait for hydrated fragments before injecting navigation fixtures and the animation frame before reading sticky geometry. Verified concurrent loops, independent controls, real background tab, simulated playback denial and reduced motion. Native 200% reflow down to 320 CSS px passed.

31/31 references, 7/7 content, lint, typecheck, static export and git diff --check passed. After correcting a duplicate test title, a parallel run exhausted memory (91/98). Serial testing exposed a measurement race (97/98). Final npm run test:e2e -- --workers=1 passed 101/101 with zero skips. See before/after measurement files, playback.json, tab.json, focus.json and zoom/log.json. Continue F with permanent standards and changed player ownership documentation.

### 2B.1 F

Made the 12-size review, zoom, safe-area and focus handling, bounded responsive values, independent motion and owner acceptance mandatory for later sections and case studies. Updated only the two architecture rows affected by moving visibility to Experience and playback intent to the individual player.

Cross-checked documented dimensions with theme and section modules. Kept project selection separate from Experience. Finish G with the measured comparison, integrity checks, preview and owner review package.

### 2B.1 G

See [the engineering report](docs/RESPONSIVE_AUDIT.md) and [local comparison gallery](artifacts/review/2b.1/index.html). Checked all 92 links, 72 primary and supplementary viewport captures and 14 continuous scroll views. Direct entry and reload passed on the export and localhost:3000. The two Wild URL changes are the only owner content edits. The private references and historical 2B review folder retain their original hashes.

31/31 references, 7/7 content, lint, typecheck, static build and 101/101 Chromium tests passed. After restoring the marker assertion and saving the focus checks, one repeat hit a worker memory failure and tap timeout (99/101). Full rerun passed with one worker and process-local memory limits. No skips. No staging or deployment. Wait for explicit owner visual approval of 2B.1. Review the gallery and concurrent playback first.

## Milestone 2B Experience

Work from `Portfolio-V3-Codex-Handoff/` on master. Owner-edited src/content/experience.ts present at `c3a0160`. Keep private `../Reference/` read-only. No dependencies added.

**Cumulative files** `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `docs/reference-index.json`, `docs/REFERENCES.md`, `src/components/sections/Experience.tsx`, `src/components/sections/Experience.module.css`, `src/components/sections/index.ts`, `src/components/PreviewPlayer.tsx`, `src/components/PreviewPlayer.module.css`, `public/media/Experience-Cognizant-Motion.mp4`, `public/media/Experience-Cognizant-Motion.webp`, `public/media/Experience-WildByNature-Motion.mp4`, `public/media/Experience-WildByNature-Motion.webp`, `tests/e2e/navigation.spec.ts`, `tests/e2e/home.spec.ts`, `tests/e2e/about.spec.ts`, `tests/e2e/experience.spec.ts`.

### 2B A

Read handoff, docs, index, installed Next guidance, source, tests and native-resolution Experience trio. Preserve the existing owner edit to src/content/experience.ts and the outstanding About photo. Found both additions in Reference/Experience Page. Indexed original filenames and bytes before implementation. Local Chromium decoded and played all three silent 30fps H.264 clips. Inspected ten distributed samples per clip. Experience-Cognizant-Motion.mp4 is a 21s 1800×648 sample workflow. Experience-Wild-By-Nature-Motion.mp4 is the 9s 1200×432 tiger overview. Wild-By-Nature-Mentor-Flow.mp4 is a separate 20s 1600×960 sample profile demonstration. Do not map it to the configured platform architecture study. Keep both detail clips private. No evident sensitive employer data in sampled overview frames.

Original 29 references match the 2A hashes. node tools/check-references.mjs passed 31/31 after indexing. Continue B with the two owner entries in the section registry.

### 2B B

Registered #experience after About. Mapped visible entries into semantic articles with date, name, role, summary, arrow and a 25:9 media slot. Owner's content takes precedence over the older Pega Constellation Intern and Full Stack Developer labels and shorter mockup copy. Preserve System Architect Intern, Full Stack Web Developer, both periods, updated summaries and Pvt. Ltd. Disabled arrows have no href. No detail route implemented.

npm run typecheck, npm run lint and node --test tools/content.test.mjs passed (7/7). Continue C with local poster frames, video playback and accessible controls.

### 2B C

Local videos use the existing preview URLs. Exact MP4 copies, 664828 and 456660 bytes respectively. Generated 56882 and 123052 byte WebP posters from the overview frames at 11.45s and 0.40s. No screenshot extraction. Native muted inline loops use intersection and tab visibility. Cognizant is the default. Choose a company label or video to switch, pause or play. Reduced motion starts on posters. The unavailable arrows use the configured study and slug without creating a route.

npm run build and lint passed. Chromium probe found no video loads at Home, advancing Cognizant time and then Wild playback with Cognizant paused. Continue D with three real navigation targets and regression capture updates.

### 2B D

The registry exposes exactly Home, About and Experience. Preserved the ruler logic, Home CTA and About source. Reserved About's previous ruler space above Experience. Moved regression captures to artifacts/review/2b. Updated count assumptions, replaced End on short About with scrolling to the end of that section and checked tab order through both players. Initial 56/57 run found the focus check was targeting the active link after tabbing scrolled Experience into view. Now checks the focused Home link and confirms activation.

npm run build passed. Home and About suites passed. npm run test:e2e -- navigation.spec.ts passed 23/23 after the focus fix. Continue E, calibrate the longer copy and both videos across nine viewports.

### 2B E

Calibrated heading, dividers and responsive media widths with separate shallow-screen spacing. Stacked at 320, 390 and 768. Two columns from 1024 through 2560. At 320 scroll down to see the second preview. Both primary desktop frames keep 25:9, mobile also keeps the full diagram (the mobile design has a simplified graphic). Preserved both owner dates and the longer second summary, using three lines at 390. Matched fallback font metrics to eliminate initial punctuation shifts. Adjusted desktop rule offsets and shallow end padding for the final run.

Nine browser geometry probes showed no horizontal spill. Three delayed-font probes passed after tuning. Provisional 2A comparisons found only mobile marker edge differences. Continue F with automated media tests, all mandatory checks, nine production captures, hash and Git checks.

### 2B F

Final checks from the application folder using Node 24 and the existing lockfile.

- `node tools/check-references.mjs "../Reference"` matched 31/31. All 31 SHA-256 hashes and the owner's pre-existing `src/content/experience.ts` hash matched the start of 2B. All original 29 match the prior 2A hashes.
- `node --test tools/content.test.mjs` passed 7/7. `npm run lint`, `npm run typecheck`, `npm run build` passed. Static / and not-found, no study routes. `npm run test:e2e` passed 84/84 Chromium tests in 14.7s, including 10 foundation, 20 Home, 14 About, 23 navigation and 17 Experience. Zero final failures and skips. `git diff --check` passed. Nonblocking terminal colour and Windows line ending warnings.
- Actual media advancing, switching, pause, offscreen, keyboard, touch, reduced motion, network failure, no-JS posters, direct hash, refresh and history verified. Additional loop boundary probes showed both still playing muted after wrapping. The two MP4s matched the supplied copies and export. Sampled local frames show generic workflow amounts and tiger/mentor UI. No apparent private records or credentials. Public-use rights are not established by visual inspection. Keep the separate Mentor Flow and claim-routing clips private. Physical-device, Safari and Firefox validation still pending.
- 320×640 (272×98, scroll), 390×844 (342×123), 768×1024 (604×217) stacked. 1024×768 (491×177), 1280×720 (609×219), 1366×768 (648×233), 1440×900 (682×246), 1920×1080 (902×325), 2560×1440 (1194×430) two columns. No page overflow. Verified at 200% text for page width at 320, 390, 768 and 1440.
- All nine captures in `artifacts/review/2b/` are ignored. Chromium export, DPR 1 at 100%, fonts ready. Cognizant frozen at 11.45s for the correction loop, Wild at 0.40s for unobstructed Field stories. Wild progress bar, pointer timing and crop differ from the reference. The owner titles, dates and responsibilities supersede the older reference text, changing wrapping and arrow placement. The second role has an extra date line. Ruler remains active on Experience.

| Experience | Home | About | Reference comparison |
| --- | --- | --- | --- |
| experience-monitor-2560x1440.png | home-monitor-2560x1440.png | about-monitor-2560x1440.png | Media starts at x=1212, y=276 and 757. Matching frame positions. Minor type and line-weight differences. |
| experience-laptop-1440x900.png | home-laptop-1440x900.png | about-laptop-1440x900.png | x=672, y=179 and 478. Text and arrow widths differ with abbreviated name. |
| experience-mobile-390x844.png | home-mobile-390x844.png | about-mobile-390x844.png | x=24, y=282 and 604. Full overview diagram has smaller type than the simplified mobile mockup. First frame is 123px tall versus 126px. Middle divider about 7px higher. |

Final RGB comparisons of all six Home and About images against 2A returned zero changed pixels, superseding the provisional D/E observations. Local preview http://localhost:3000/#experience returned 200 with the updated role. Use `npm run dev` if stopped or `npm run preview` after a build on port 4173. Nine modified files include one untouched owner edit. Nine untracked additions. No stage, commit, push, deployment or detail implementation. Preserve the missing Howrah Bridge photo status. Do not treat Mentor Flow as the configured WildByNature-Platform-Architecture.mp4.

31/31 references unchanged, 7/7 content and 84/84 Chromium tests passed. Static build, lint, typecheck, whitespace and six regression image comparisons passed. Stop for manual review. Wait for explicit owner approval before 2C.

## Milestone 2A About

Work from `Portfolio-V3-Codex-Handoff/` on master. Clean baseline at `6ca451d`. Keep private `../Reference/` read-only. No dependencies added.

**Cumulative files** `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `src/app/page.tsx`, `src/components/sections/index.ts`, `src/components/sections/About.tsx`, `src/components/sections/About.module.css`, `src/content/about.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/SectionRuler.tsx`, `tests/e2e/navigation.spec.ts`, `tests/e2e/home.spec.ts`, `src/components/SectionRuler.module.css`, `tests/e2e/about.spec.ts`.

### 2A A

Reviewed instructions, docs, tests, installed Next image guidance, Git and the three native About PNGs. The copy matches about.ts. Measured photo frames at x/y with width × height. Monitor 193/138, 930×995. Laptop 88/91, 560×610. Mobile 24/26, 342×217 above text. Desktop education pairs share rows, mobile stacks them. No standalone photo in workspace or named source in Git history. Do not extract or substitute. Keep /media/kolkata.png configured, show an explicit temporary placeholder and defer photo review.

Reference checker matched 29/29. Captured SHA-256 baselines for all 29 files in memory. Continue with B, implement About after Home and reserve the measured frame.

### 2A B

Added an ordered component registry for Home and About, the #about section, labeled figure, location caption, h2, story and education definition list. Existing content drives all facts. about.photo.available is false, preventing requests for the missing file. The future image uses a reserved, monochrome cover frame. No Home or theme changes. Browser probe on out/ measured the three target frame dimensions and origins and found no page-width overflow at nine sizes.

npm run typecheck, npm run lint and npm run build passed. Continue with C, expose both anchors in the static export and test actual navigation.

### 2A C

The registry now supplies both initial anchors to SectionRuler in static HTML. Four future labels stay disabled. Updated one-section assumptions, scoped figure selectors, checked the reserved space at the end of short Home layouts and moved Home viewport captures to artifacts/review/2a/home-*.png. Fixtures cover only absent sections. First build caught a test DOM type error, fixed via getBoundingClientRect. The first 19/20 navigation run exposed Chromium restoring y=367 after fast clicks. Replaced global scroll padding with a scroll margin on focused main content, keeping sticky anchors outside that rule. Verified real clicks, single active change per scroll direction, keyboard, touch, motion, direct entry, refresh and history.

npm run build and npm run test:e2e -- navigation.spec.ts home.spec.ts --reporter=list passed 40/40 on rerun. Continue with D, compare typography, spacing, active marker and Home captures at all requested sizes.

### 2A D

Calibrated grid, label, paragraph widths, line heights, location tag and education dividers from separate comparisons of the three references. Preserved the phrase “web app” with a nonbreaking space in about.ts. Tuned monitor spacing independently. Shared the ruler's fallback font metrics in globals.css for education alignment. On short screens, use the existing geometry check to keep the sticky ruler out of the first illustration until Home's reserved space reaches the viewport edge. No Home source or artwork changes. Verified all nine widths, 320×640 uses natural vertical scroll. Matched primary frame bounds. Provisional captures in artifacts/review/2a/ show small glyph, tick and marker differences, with the original photo still pending. Adjusted the narrow education gap and tablet end padding before final checks.

Home and navigation rerun passed 40/40. Direct #about delayed-font probes showed no shifts at nine widths. Home RGB comparison matched desktop and differed at seven mobile marker-edge pixels. Continue with E, test About and rerun mandatory checks against the latest export, regenerate all six captures and verify Git.

### 2A E

Final verification on Node 24.7.0 from the application directory. Fixed an intermediate React lint warning and error by using scrollBy on the ruler with an explicit ref dependency. Repeated the full sequence.

- `node tools/check-references.mjs "../Reference"` matched every indexed filename and size. The 29 SHA-256 results matched the pre-edit baseline.
- `node --test tools/content.test.mjs` passed 7/7. `npm run lint`, `npm run typecheck`, `npm run build` passed. Static Home and About at / plus the Next not-found output. No standalone About route.
- `npm run test:e2e` passed 64/64 in Chromium. Foundation 10, Home 20, ruler 20, About 14. Zero failures or skips in either final suite. Includes no-JS content and anchor checks, direct #about, reload, active marker, scrolling, history, touch, keyboard, reduced motion, double text and delayed fonts. Without JavaScript, anchors work but the live marker requires hydration. No physical-device or cross-browser signoff.
- `git diff --check` passed. Nonblocking CRLF and terminal color warnings. Ten tracked edits and four untracked source/test additions. Nothing staged. Confirmed Reference, out/ and all six screenshots ignored. Dev preview http://localhost:3000/#about returned 200 with both anchor and content. If stopped, use `npm run dev`. Use `npm run preview` after building for the export on 4173.

**Production evidence** at `artifacts/review/2a/`, Chromium 100% zoom, scale 1. All About screenshots show the labeled temporary frame and active About marker. Both paragraphs match the reference line counts and wraps, with minor type edges, caption and rule differences.

| About | Home regression | Comparison |
| --- | --- | --- |
| about-monitor-2560x1440.png | home-monitor-2560x1440.png | Frame 930×995 at 193/138. Some heading edges differ by 4px and marker ends 1px lower. Home PNG identical to 1C. |
| about-laptop-1440x900.png | home-laptop-1440x900.png | Frame 560×610 at 88/91. Some heading edges differ by 3px, education by about 1px. Home PNG identical to 1C. |
| about-mobile-390x844.png | home-mobile-390x844.png | Frame 342×217 at 24/26. Label and text edges differ about 1px. Home differs on seven marker pixels only. |

All nine sizes passed. Stacked at 320×640, 390×844 and 768×1024. Two columns at 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1440. At 320×640 scroll to read the education rows above the ruler. The four remaining destinations stay disabled. CTA fragment remains unchanged until 3A.

**Photo follow-up** after an approved standalone source arrives, verify it against all three references, optimize locally, put it at `public/media/kolkata.png` or update the configured path, set `about.photo.available` to true, recalibrate both crops and rerun all checks and captures before visual signoff. No extraction from screenshots.

29/29 references unchanged, 7/7 content and 64/64 Chromium tests passed, lint, typecheck, export and whitespace checks passed. Stop for owner review. Final visual acceptance awaits the approved photo and crop verification.

## Milestone 1C navigation and verification

1B committed on master at `8c8731d`. Clean initial tree. Work is local in `Portfolio-V3-Codex-Handoff/`. No dependency changes or changes to the private sibling `../Reference/`.

**Cumulative files** `src/app/layout.tsx`, `src/components/SectionRuler.tsx`, `src/components/SectionRuler.module.css`, `src/components/sections/Home.module.css`, `src/content/site.ts`, `src/content/theme.css`, `DEVELOPMENT_PROGRESS.md`, `AI_HANDOVER.md`, `src/app/globals.css`, `src/components/sections/Home.tsx`, `tests/e2e/home.spec.ts`, `tests/e2e/navigation.spec.ts`.

### 1C A

Reviewed the roadmap, three Home references, source, tests and Git baseline. Added SectionRuler after main, a responsive SVG scale, accent pen, shared height and safe-area allowance. Kept the approved site.navigation order and short labels. Unavailable labels are disabled text. Reserved space in Home without changing the stack. `node tools/check-references.mjs "../Reference"` matched all assets. A Chromium probe of out/ found one Home anchor and inspected the nine sizes. Prevented desktop labels from shrinking inside their alignment slots after the probe. Recheck in C. No review captures yet.

29/29 references, npm run typecheck, lint and build passed. Only Home exists. Dynamic behavior and final layout checks pending. Continue with B, implement and test native anchors and scroll tracking.

### 1C B

Added native hash links, a single frame-coalesced geometry check with resize and DOM observers, sticky positioning with multiple sections, reduced-motion-aware marker animation and bottom scroll padding. No scroll-driven history writes. The approved CTA retains `/#projects` and describes availability via title and aria-description until 3A. Remove this description when Projects ships. Playwright tested focus, touch, history, scroll, motion and no-JS Home. Scoped the static stack list check to its figure to distinguish it from the new list and directed future captures to `artifacts/review/1c/`. No production fixtures.

npm run typecheck, lint and build passed. npm run test:e2e -- navigation.spec.ts --reporter=list passed 5/5. Only Home is live. Multi-section verification is fixture-only. Continue with C, compare production renders at the three primary sizes and measure all nine.

### 1C C

Compared each Home reference with its Chromium production render at DPR 1 and 100% zoom. Above y=753 mobile, 779 laptop and 1247 monitor, RGB pixels match the approved 1B captures exactly. No illustration edits. Matched rail rhythm, tuned the mobile spacing and added a metric-adjusted fallback after the first Home run passed 13/20 with seven delayed-font shift failures. Retest 20/20. Fixed tablet overlap seen at double text size by allowing the ruler alone to scroll. Probe with Chromium's safe area override at 390×844 reserved 34px, with the ruler starting at y=719 and illustration ending at y=705.5.

| Production capture under `artifacts/review/1c/` | Comparison against Home reference |
| --- | --- |
| `mobile-390x844.png` | Rail y=761. Home marker bounds x=34–43 y=753–786 match. Label edges differ by up to 2px. Slightly different dot and plate details. |
| `laptop-1440x900.png` | Rail y≈789. Marker matches x=143–155 y=779–821. Minor tick and glyph differences. CTA remains 1px lower than the reference. |
| `monitor-2560x1440.png` | Rail y≈1262. Marker x=257–275 starts at y=1248 and ends 1px lower. Some line weights and type edges differ. Cover reflections and ground shadow remain approximate. |

Checked 320×640, 390×844, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1440. All clear of Home content with no horizontal overflow. Narrowest layout scrolls vertically. At 200% text, tested 320 and 768 with isolated destinations.

npm run build passed and npm run test:e2e -- home.spec.ts navigation.spec.ts --reporter=list passed 36/36 after corrections. Small type and artwork differences. Only Home is live. Continue with D, run all mandatory commands and recheck screenshots and Git.

### 1C D

Final run from the application directory on Node 24.7.0.

- `node tools/check-references.mjs "../Reference"` matched all 29 filenames and sizes. Reviewed the Home trio separately.
- `node --test tools/content.test.mjs` passed 7/7. `npm run lint`, `npm run typecheck` and `npm run build` passed. Static output under `out/` includes Home and Next's not-found page.
- `npm run test:e2e` passed 47/47 including the original 30 and 17 navigation checks. Zero failures or skips in the final suites. Chromium production preview on 127.0.0.1:4173. Verified safe-area behavior with Emulation.setSafeAreaInsetsOverride after an initial probe used an unsupported method name. No physical phone or Safari checks.
- Final captures in `artifacts/review/1c/` are the three named in C. Rechecked dimensions, marker bounds and identical above-ruler RGB against 1B after regeneration. At 320×640 the document is 692px tall. Touch areas measure at least 44×44 CSS pixels at all nine sizes.
- `git diff --check` passed. Nonblocking Windows line-ending and terminal color warnings. Nine tracked modifications, three untracked additions, no staged changes. Captures, export and Reference remain ignored. Existing http://localhost:3000 returned 200 with Sections markup. Use `npm run dev` if stopped or `npm run preview` after building.
- Real section synchronization still requires later content. Home uses native anchors. The other ruler items are unavailable. `/#projects` on the pre-existing CTA only changes the fragment until 3A. For a future authorized 2A, first resolve the missing standalone `public/media/kolkata.png` source against the three About references. No About implementation started. No automatic commit, push or deployment.

29/29 references, 7/7 content tests, lint, typecheck, static build, 47/47 Chromium tests and git diff --check passed. Home only. Other sections tested in fixtures. Visual differences in C. Projects CTA has no live target. Stop for owner review. Require explicit authorization before starting 2A.

## Milestone 1B homepage and stack

### 1B A · Stack artwork and label component

Verified clean master and inspected all three Home PNGs at native resolution. Added `public/media/stack.svg`, `src/components/SoftwareStack.tsx` and `src/components/SoftwareStack.module.css`. Changed only the artwork path in `src/content/home.ts`. The 800×820 SVG uses beveled paths, gradients, vent patterns, grain and soft occlusion shadows with no copied reference pixels. Decoded the SVG locally and checked the four plates. Label order stays in home.layers. Leader anchors follow the same projection. No new dependency.

29/29 references, 7/7 content tests, lint and typecheck passed. SVG reconstruction requires browser comparison. Resume B by replacing the title surface with Home inside Container.

### 1B B · Homepage content and responsive composition

Replaced `src/app/page.tsx` and removed the obsolete temporary `src/app/page.module.css`. Added `src/components/sections/Home.tsx` and `Home.module.css`. Reused the existing Container, local Inter, home.ts and main landmark. Server-rendered the editable two-line name, orange period, eyebrow, intro and CTA. The static preview has no navigation or invented target. Captured from the static build with Playwright at scale 1 after font readiness and SVG decoding.

Production build passed, first captures from out at nine widths showed no horizontal overflow. First pass needs dot, type, shadow and spacing adjustments. CTA points to /#projects which belongs to a later milestone. Resume C with the captures under artifacts/review/1b and compare the hero above the deferred ruler.

### 1B C1 · Recovered 1B source and tests

Recovered on master, approved base `9fa629e`. Logs ended at B, but code already includes monitor and period alignment, SVG lighting corrections, fallback font metrics and 11 Home tests. The last run passed 21 browser tests. No staged changes. The two new blocks in `AGENTS.md` match the installed `node_modules/next/dist/server/lib/generate-agent-files.js` markers. Preserve separately for owner review. Existing port 3000 listener left untouched. No reinstallation or restart needed.

Checked working tree, unstaged and staged diffs, recent commits, untracked sources and nine captures. AGENTS.md contains Next-generated additions outside the homepage implementation. Continue at C2 with the existing calibrated build and compare against all three originals.

### 1B C2 · Final comparison and SVG calibration

Compared the implementation and approved native PNGs. The previous heading baseline, period spacing, CTA and fallback adjustments were already present. Measured first heading pixels at y=74, 192 and 318 on mobile, laptop and monitor in both versions. Kept layout and future ruler space. Adjusted only `public/media/stack.svg` in C2 for a cooler smoked top, orange saturation, darker aluminium shadow and smoother base shading. The reference uses more complex reflections than this vector reconstruction.

Static rebuild and nine viewport captures passed, compared with all three originals. Some reflections, shadows, fin detail and text antialiasing differ. Ruler deferred to 1C. Resume C3 by adding a delayed-font check and final capture filenames, then run all mandatory commands.

### 1B C3 · Regression suite and production verification

Kept all ten 1A regressions in `tests/e2e/foundation.spec.ts` and moved screenshot responsibility to `tests/e2e/home.spec.ts`. Added nine layout, nine cold-font and two interaction tests. Checked focus, reduced motion, JavaScript-disabled content, real mobile-size touch emulation and static 404. A 250 ms font delay yielded no Chromium layout-shift entries across the nine widths. An additional manual 200% root text-size probe had no horizontal overflow. At high text zoom the narrow key moves under the plates.

From the application root on Node v24.7.0 ran `node tools/check-references.mjs "../Reference"`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` and `git diff --check`. Playwright served the fresh export on port 4173. Git emitted Windows line-ending notices only. No reinstall, new dependencies, staging, commit, push or deployment.

29/29 indexed references, 7/7 content tests, 30/30 Chromium tests, lint, typecheck, build and whitespace checks passed. CTA verifies the configured fragment only. No Projects section or navigation system implemented. Resume C4 by checking the three named files in artifacts/review/1b, Git exclusions and the final comparison.

### 1B C4 · A, B and C1–C4 complete

**Final evidence** · Chromium at 100% zoom and device scale 1, after local fonts and SVG decode. Captured from the production export. Each named PNG matches its corresponding C2 capture byte for byte.

| Capture in `artifacts/review/1b/` | Compared with reference above the ruler |
| --- | --- |
| `mobile-390x844.png` | Two name lines, 167×47 CTA at (24,372), artwork below. Slightly different dot edge and label rendering. |
| `laptop-1440x900.png` | 192×54 CTA at (88,583), one pixel below reference. Heading and artwork edges differ by a few pixels. |
| `monitor-2560x1440.png` | 284×78 CTA at (193,913). Name begins at y=318. Cover reflections and ground shadow are approximations. |

At 320×640, 390×844 and 768×1024 the illustration follows the CTA. At 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1440 the illustration sits to the right. Each width passed the two-line, label, visibility, spacing and overflow checks. 320×640 uses a 689px document with natural vertical scrolling. Reserved space is intentional. No ruler, scroll sync or Projects section was built. The link retains `/#projects`.

**Files for review** · Modified both logs, `src/app/page.tsx`, `src/content/home.ts`, `tests/e2e/foundation.spec.ts`. Removed the retired 1A sample stylesheet `src/app/page.module.css`. New `public/media/stack.svg`, `src/components/SoftwareStack.tsx`, `src/components/SoftwareStack.module.css`, `src/components/sections/Home.tsx`, `src/components/sections/Home.module.css` and `tests/e2e/home.spec.ts`. Also present is the independently generated `AGENTS.md` diff described in C1. No package changes. The 10,195-byte SVG matches the export. No indexed reference file was found there. All 29 matched by name and size, with SHA-256 values stable across final verification.

**Git and preview** · Verified ignored references, environment, node_modules, .next, out, test outputs and all named screenshots. Ready for owner Git review with generated instructions considered separately. No staging or publishing. Existing preview http://localhost:3000 returned 200 with the SVG. Restart only if needed with `npm run dev`. For a static preview use `npm run build` and `npm run preview` at http://127.0.0.1:4173. Stop the static preview before running Playwright.

29/29 references, 7/7 content tests, lint, typecheck, static export, 30/30 Chromium tests, three primary visual comparisons and git diff --check passed. Vector material and type rasterization differences remain. Projects destination and navigation ruler deferred. Stop for owner review. Begin 1C only with explicit authorization.

## Milestone 1A foundation and design system

### A · Verified repository and application foundation

- Owner approved Milestone 0. Started from clean `master` at `413bc70`, tracking `origin/master`. `git rev-parse --show-toplevel` returned `C:/IMPORTANT/Portfolio.Ankan.Latest`. The 0 Git snapshot below is historical. Work only inside this repository. No staging, commit, push or deployment.
- Extended `../.gitignore` for generated types, credentials, Playwright and review paths. `git check-ignore -v` verified the existing reference and environment rules plus nested artifacts. Created `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `src/app/layout.tsx` and `src/app/page.tsx`. Configured static export, trailing slashes, unoptimized local images, strict TypeScript and a temporary title only.
- Node 24.7.0 and npm 11.12.1. Locked Next 16.5.3, React and React DOM 19.3.1, @fontsource-variable/inter 5.3.2, TypeScript 6.0.3, @types/node 24.19.5, @types/react 19.3.4, @types/react-dom 19.3.0, ESLint 10.17.0, @eslint/js 10.0.1, @next/eslint-plugin-next 16.5.3, eslint-plugin-react-hooks 7.1.1, typescript-eslint 8.76.0, @playwright/test 1.66.1 and sirv-cli 3.0.1.
- `node tools/check-references.mjs "../Reference"` 29/29 and `node --test tools/content.test.mjs` 7/7. Resolved npm peer conflicts with the Next preset by using the official Next plugin directly with compatible ESLint 10 plugins. No forced peer overrides. `npm ci --no-fund --prefer-offline` passed, zero reported vulnerabilities. `npm ls --depth=0` exited 0 and labels three optional lockfile entries extraneous on Windows (@img/sharp-wasm32, @emnapi/runtime and tslib), even on clean install. `npm run typecheck` and `npm run build` passed. Confirmed `out/index.html` and `out/404.html`.

### B · Verified design system

Reviewed Home at three sizes. Measured paper #f4f5f3 and checked ruler positions against the planned gutters. Extended `src/content/theme.css` with the approved palette, font stack, weights, fluid type and spacing, line heights, hairlines, 56ch reading width and 140rem container cap. Breakpoints at 48, 64 and 120rem. Added `src/app/globals.css` for base elements, keyboard focus and reduced motion. Updated `src/app/layout.tsx` to import the local [Inter variable package](https://fontsource.org/fonts/inter) and styles. Preserved the upstream OFL 1.1 notice in `public/licenses/Inter-OFL.txt`.

`npm run build` passed. Inspected compiled CSS with Node for Inter, focus, reduced motion, gutter and paper tokens. Seven WOFF2 subsets were exported. `Get-FileHash` matched the public license to the package license. Browser checks follow in C.

### C · Verified structure and responsive behavior

- Updated `src/app/layout.tsx` and `src/app/page.tsx`. Added `src/app/layout.module.css`, `src/app/page.module.css`, `src/components/Container.tsx` and `src/components/Container.module.css`. The layout owns language, metadata, skip link and focusable main. The temporary test surface renders only `site.title`. Retire the temporary sample and its styles when Home is authorized. Reuse the container and avoid a second main landmark.
- Added `eslint.config.mjs`, `playwright.config.ts` and `tests/e2e/foundation.spec.ts`. ESLint initially flagged Node globals in the supplied tools. Declared the four read-only globals for tool modules. No existing test or script was edited. The Playwright check measures the current container inside main. Keep equivalent coverage as real sections replace the title.
- From the app root, `node tools/check-references.mjs "../Reference"` matched 29/29. `node --test tools/content.test.mjs` passed 7/7. `npm run lint` and `npm run typecheck` exited 0. `npm run build` generated static HTML for / and the error page. `npx playwright install chromium --only-shell` installed Chromium headless shell 1260. `npm run test:e2e` passed 10/10 against `out/` served by `npm run preview` on loopback port 4173. No preview left running.
- Chromium at scale 1 verified local Inter loading, metadata, paper and ink, typography, balanced margins and zero horizontal overflow at 320, 390, 768, 1024, 1440, 1920 and 2560 pixels wide. Also verified keyboard focus transfer, reduced transitions and doubled text at 320, HTML without JavaScript, unknown-route 404 and license delivery. No homepage or cross-browser sign-off implied.
- Inspected temporary captures in ignored `artifacts/review/1a/` named `390x844.png`, `1440x900.png` and `2560x1440.png`. Respective side gutters approximately 22, 88 and 160 px, content widths 346, 1264 and 2240 px. No reference copied into the export.
- `git diff --check` passed. Four tracked files modified including both tracking documents, plus 15 new files. Nothing staged. No change to the parent repository. Owner will review and handle version control.

### Resume after 1A

Read both logs and verify Git status first. On a fresh checkout use Node 24 and `npm ci`, then install the Playwright shell if absent. Use `npm run dev` for development. Run `npm run build` before `npm run test:e2e` so tests use the current export. For manual inspection after build, run `npm run preview` at http://127.0.0.1:4173 and stop it before Playwright uses that port. No owner approval for 1B recorded.

The Milestone 0 snapshot below preserves the original audit. Its repository, dependency and font findings are superseded by 1A.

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
- **4B–4C** · Contact uses Web3Forms and the confirmed public email fallback. Keep all automated checks mocked. Owner delivery check pending.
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
| 21 Dec 2026 | 1A A | See checkpoint A and both logs | 29/29 references, 7/7 tests, npm ci, typecheck and build passed | Checkpoint A verified. | Resume at B by measuring the Home references and loading licensed Inter locally. |
| 21 Dec 2026 | 1A B | See checkpoint B and both logs | Static build, CSS token inspection and Inter license comparison passed | Checkpoints A and B verified. | Resume at C by adding the CSS Module container and metadata around the temporary title. |
| 21 Dec 2026 | 1A C | See checkpoint C and both logs | 29/29 references, 7/7 content tests, lint, typecheck, static build and 10/10 Chromium tests passed | Checkpoints A, B and C verified. No portfolio sections implemented. | Stop for owner review. Only after explicit 1B approval, check the original stack artwork against the three Home references before replacing the temporary title. |
| 21 Dec 2026 | 1B A | Both logs and 1B A paths | 29/29 references, 7/7 content tests, lint and typecheck passed | SVG reconstruction requires browser comparison | Resume B by replacing the title surface with Home inside Container. |
| 21 Dec 2026 | 1B B | Both logs and 1B B paths | Production build passed, first captures from out at nine widths showed no horizontal overflow | First pass needs dot, type, shadow and spacing adjustments. CTA points to /#projects which belongs to a later milestone | Resume C with the captures under artifacts/review/1b and compare the hero above the deferred ruler. |
| 21 Dec 2026 | 1B C1 | Both logs and 1B C1 paths | Checked working tree, unstaged and staged diffs, recent commits, untracked sources and nine captures | AGENTS.md contains Next-generated additions outside the homepage implementation | Continue at C2 with the existing calibrated build and compare against all three originals. |
| 21 Dec 2026 | 1B C2 | Both logs and 1B C2 paths | Static rebuild and nine viewport captures passed, compared with all three originals | Some reflections, shadows, fin detail and text antialiasing differ. Ruler deferred to 1C | Resume C3 by adding a delayed-font check and final capture filenames, then run all mandatory commands. |
| 21 Dec 2026 | 1B C3 | Both logs and 1B C3 paths | 29/29 indexed references, 7/7 content tests, 30/30 Chromium tests, lint, typecheck, build and whitespace checks passed | CTA verifies the configured fragment only. No Projects section or navigation system implemented | Resume C4 by checking the three named files in artifacts/review/1b, Git exclusions and the final comparison. |
| 21 Dec 2026 | 1B C4 | Both logs and 1B C4 paths | 29/29 references, 7/7 content tests, lint, typecheck, static export, 30/30 Chromium tests, three primary visual comparisons and git diff --check passed | Vector material and type rasterization differences remain. Projects destination and navigation ruler deferred | Stop for owner review. Begin 1C only with explicit authorization. |
| 21 Dec 2026 | 1C A | Both logs and 1C files above | 29/29 references, npm run typecheck, lint and build passed | Only Home exists. Dynamic behavior and final layout checks pending | Continue with B, implement and test native anchors and scroll tracking. |
| 21 Dec 2026 | 1C B | Both logs and 1C files above | npm run typecheck, lint and build passed. npm run test:e2e -- navigation.spec.ts --reporter=list passed 5/5 | Only Home is live. Multi-section verification is fixture-only | Continue with C, compare production renders at the three primary sizes and measure all nine. |
| 21 Dec 2026 | 1C C | Both logs and 1C files above | npm run build passed and npm run test:e2e -- home.spec.ts navigation.spec.ts --reporter=list passed 36/36 after corrections | Small type and artwork differences. Only Home is live | Continue with D, run all mandatory commands and recheck screenshots and Git. |
| 21 Dec 2026 | 1C D | Both logs and 1C files above | 29/29 references, 7/7 content tests, lint, typecheck, static build, 47/47 Chromium tests and git diff --check passed | Home only. Other sections tested in fixtures. Visual differences in C. Projects CTA has no live target | Stop for owner review. Require explicit authorization before starting 2A. |
| 21 Dec 2026 | 2A A | Both logs and 2A files above | Reference checker matched 29/29. Captured SHA-256 baselines for all 29 files in memory | Missing standalone Howrah Bridge photo. Placeholder only | Continue with B, implement About after Home and reserve the measured frame. |
| 21 Dec 2026 | 2A B | Both logs and 2A files above | npm run typecheck, npm run lint and npm run build passed | Missing standalone Howrah Bridge photo. Placeholder only | Continue with C, expose both anchors in the static export and test actual navigation. |
| 21 Dec 2026 | 2A C | Both logs and 2A files above | npm run build and npm run test:e2e -- navigation.spec.ts home.spec.ts --reporter=list passed 40/40 on rerun | Missing standalone Howrah Bridge photo. Placeholder only | Continue with D, compare typography, spacing, active marker and Home captures at all requested sizes. |
| 21 Dec 2026 | 2A D | Both logs and 2A files above | Home and navigation rerun passed 40/40. Direct #about delayed-font probes showed no shifts at nine widths. Home RGB comparison matched desktop and differed at seven mobile marker-edge pixels | Missing standalone Howrah Bridge photo. Placeholder only | Continue with E, test About and rerun mandatory checks against the latest export, regenerate all six captures and verify Git. |
| 21 Dec 2026 | 2A E | Both logs and 2A files above | 29/29 references unchanged, 7/7 content and 64/64 Chromium tests passed, lint, typecheck, export and whitespace checks passed | Missing standalone Howrah Bridge photo. Placeholder only | Stop for owner review. Final visual acceptance awaits the approved photo and crop verification. |
| 21 Dec 2026 | 2B A | Both logs and 2B files above | Original 29 references match the 2A hashes. node tools/check-references.mjs passed 31/31 after indexing | Owner copy differs from references. Study links pending. About photo still missing | Continue B with the two owner entries in the section registry. |
| 21 Dec 2026 | 2B B | Both logs and 2B files above | npm run typecheck, npm run lint and node --test tools/content.test.mjs passed (7/7) | Owner copy differs from references. Study links pending. About photo still missing | Continue C with local poster frames, video playback and accessible controls. |
| 21 Dec 2026 | 2B C | Both logs and 2B files above | npm run build and lint passed. Chromium probe found no video loads at Home, advancing Cognizant time and then Wild playback with Cognizant paused | Owner copy differs from references. Study links pending. About photo still missing | Continue D with three real navigation targets and regression capture updates. |
| 21 Dec 2026 | 2B D | Both logs and 2B files above | npm run build passed. Home and About suites passed. npm run test:e2e -- navigation.spec.ts passed 23/23 after the focus fix | Owner copy differs from references. Study links pending. About photo still missing | Continue E, calibrate the longer copy and both videos across nine viewports. |
| 21 Dec 2026 | 2B E | Both logs and 2B files above | Nine browser geometry probes showed no horizontal spill. Three delayed-font probes passed after tuning. Provisional 2A comparisons found only mobile marker edge differences | Owner copy differs from references. Study links pending. About photo still missing | Continue F with automated media tests, all mandatory checks, nine production captures, hash and Git checks. |
| 21 Dec 2026 | 2B F | Both logs and 2B files above | 31/31 references unchanged, 7/7 content and 84/84 Chromium tests passed. Static build, lint, typecheck, whitespace and six regression image comparisons passed | Owner copy differs from references. Study links pending. About photo still missing | Stop for manual review. Wait for explicit owner approval before 2C. |
| 21 Dec 2026 | 2B.1 A | See 2B.1 files | 31/31 references, 7/7 content, lint, typecheck and export passed. 83/84 baseline browser tests passed, 0 skipped. The temporary navigation fixture sometimes found three links instead of six (2/3 passed on isolated repeat) | About photo pending | Audit causes in B and retain the fixture assertion. |
| 21 Dec 2026 | 2B.1 B | See 2B.1 files | No baseline horizontal overflow. Measurements confirmed a shortage of vertical space and weak mobile separation | About photo pending | Implement C using section-specific width and height limits and independent mobile spacing. |
| 21 Dec 2026 | 2B.1 C | See 2B.1 files | Production build and 36 preliminary geometry checks passed for width. At 1440×700 About now clears the ruler by 56px. Final tuning and target assertions pending | About photo pending | Continue D with section-level visibility, explicit independent user intent and exact supplied filenames. |
| 21 Dec 2026 | 2B.1 D | See 2B.1 files | Fixed a local visible selector name collision caught by the build. Rebuilt and verified concurrent playback in Chromium at 390×844 (both 0.539→1.097s). On return the paused clip stayed at 1.171s and the other resumed | About photo pending | Continue E with production regression tests, real zoom and full before/after evidence. |
| 21 Dec 2026 | 2B.1 E | See 2B.1 files | 31/31 references, 7/7 content, lint, typecheck, static export and git diff --check passed. After correcting a duplicate test title, a parallel run exhausted memory (91/98). Serial testing exposed a measurement race (97/98). Final npm run test:e2e -- --workers=1 passed 101/101 with zero skips. See before/after measurement files, playback.json, tab.json, focus.json and zoom/log.json | About photo pending | Continue F with permanent standards and changed player ownership documentation. |
| 21 Dec 2026 | 2B.1 F | See 2B.1 files | Cross-checked documented dimensions with theme and section modules. Kept project selection separate from Experience | About photo pending | Finish G with the measured comparison, integrity checks, preview and owner review package. |
| 21 Dec 2026 | 2B.1 G | See 2B.1 files | 31/31 references, 7/7 content, lint, typecheck, static build and 101/101 Chromium tests passed. After restoring the marker assertion and saving the focus checks, one repeat hit a worker memory failure and tap timeout (99/101). Full rerun passed with one worker and process-local memory limits. No skips. No staging or deployment | About photo pending | Wait for explicit owner visual approval of 2B.1. Review the gallery and concurrent playback first. |
| 22 Dec 2026 | 2C A | See 2C files | 31/31 references, baseline export and 36 before captures passed. Both overview clips advanced on all 12 Experience visits. | Wild detail reserved | Implement B with a shared publication rule, typed study and static route, independent arrow and active ruler. |
| 22 Dec 2026 | 2C B | See 2C files | Source wiring reviewed. Build awaits the study stylesheet and StudyMotion component. | Wild detail reserved | Finish C with the verified detail MP4 and poster, vertical flow, layout and initial export. |
| 22 Dec 2026 | 2C C | See 2C files | First production export passed with only Cognizant generated. All 13 initial captures had zero horizontal overflow and Experience active. Return focus landed on #experience. Lint flags the native root return link. Initial mobile page height 1398px, short laptops scroll 9px and 4px. | Wild detail reserved | Calibrate D against the reference, address native link lint, test the boundaries and capture the revised export. |
| 22 Dec 2026 | 2C D | See 2C files | 31 references, 9 content tests, lint, typecheck, export and first 123 Chromium checks passed. Verified 200% zoom and real tab suspension. Pixel comparisons found a fragment outline on Experience. Limited the fix to its noninteractive root, retained control rings and added a safe area test. | Wild detail reserved | Run E on the final export, verify all 124 checks and 36 pixel comparisons, confirm preview and complete the report. |
| 22 Dec 2026 | 2C E | Report and files above | 31/31 references, 9/9 content, lint, typecheck, production export, 124/124 Chromium tests, 36/36 unchanged screenshot pairs and whitespace checks passed. | About photo pending and Wild detail reserved | Wait for explicit owner visual approval of 2C. No staging, commit, push, deployment or 3A. |
| 22 Dec 2026 | 3A A | See 3A files | 31/31 references matched. Reuse the 2C baseline of 9 content tests, 124 browser tests, 36 section and 13 study viewport captures. | URLs and two previews absent | Implement B with typed selection, links, query state, CTA and registry. Then finish C media and D calibration before full E verification. |
| 22 Dec 2026 | 3A B | See 3A files | Source wiring reviewed. Existing URLs are blank and the last two projects have no media. Initial export awaits ProjectPreview. | URLs and two previews absent | Finish C with the verified Inventory MP4, poster, expandable player and playback checks. |
| 22 Dec 2026 | 3A C | See 3A files | Build and lint passed after initial edits. Local browser confirmed direct NexChat made no preview request. Inventory advanced 0.490→0.896s through expansion. Back/Forward preserved the unrelated query. First comparisons caught a selected arrow angle and secondary stack alignment issue. | URLs and two previews absent | Refine D, then capture normal and expanded views, measure 200% zoom and compare the approved baseline. |
| 22 Dec 2026 | 3A D | See 3A files | Static export passed. Zero page overflow and ≥25px clearance after scrolling. Native 200% at 720×450, 768×365 and 320×640 passed. 42/49 prior views identical. Six tiny ruler raster differences and three pixels in one Experience frame, see regression.json. | URLs and two previews absent | Finish E by exercising navigation, keyboard, mobile, video and dialog states. Run all checks on a fresh export and document results. |
| 22 Dec 2026 | 3A E | See 3A files and docs/SELECTED_WORK_REVIEW.md | 31/31 references, 11/11 content, lint, typecheck, static export, 148/148 one-worker Chromium tests, 49 pixel comparisons recounted and git diff --check passed | Two missing previews, blank URLs, Chromium only | Await owner approval of 3A. No 3B authorization. |
| 22 Dec 2026 | Wild By Nature A–C | See Wild By Nature checkpoints | 31/31 references, 11/11 content, lint, typecheck, static export, 166/166 Chromium tests, 14 layouts and 3 native zoom checks passed | Visual review pending | Preserve both studies and wait for approval. |
| 22 Dec 2026 | 3B A | See 3B files | 31/31 reference names and sizes matched. Source and runtime SHA-256 match. Prior 166/166 Chromium tests. | No API source or URLs | Implement B with shared publication checks, static route, overview action, content, return focus and ruler state. |
| 22 Dec 2026 | 3B B | See 3B files | Reviewed wiring and content against the three supplied references. Build awaits the detail player mode and CSS. | No API source or URLs | Implement C, export and measure the detail and overview at normal and native 200% zoom. |
| 22 Dec 2026 | 3B C | See 3B files | Static export passed. All 15 views at DPR 1 had zero horizontal overflow. Mobile full scroll is 1180px at 390px width. Native 200% zoom passed at 720×450, 768×365 and 320×640. Evidence in artifacts/review/3b/. | No API source or URLs | Run focused and full verification in D, resolve defects and record comparison results. |
| 22 Dec 2026 | 3B D | See 3B files | 31/31 references, 12/12 content tests, lint, typecheck, 6/6 static generation, 190/190 Chromium tests with one worker and git diff --check passed. | No API source or URLs | Finish E by checking the local gallery, report and working tree, then await owner review. |
| 22 Dec 2026 | 3B E | See 3B files | 31/31 references, 12/12 content, lint, typecheck, 6/6 static generation, 190/190 Chromium tests, 26/26 study comparisons, 9/9 primary overview matches and git diff --check passed. | No API source or URLs | Await explicit owner visual approval of 3B. |
| 22 Dec 2026 | 4A A | See 4A files | 31/31 references matched. Previous saved results show 190 browser and 12 content passes. | Physical devices unverified | Implement Skills and activate its ruler link, then verify a working preview. |
| 22 Dec 2026 | 4A B | See 4A files | Typecheck passed. Scoped an initially rejected CSS Modules selector and confirmed http://localhost:3000/#skills returned 200 with /Skills active at all three primary widths. Initial screenshots saved in artifacts/review/4a/initial/. | Physical devices unverified | Calibrate against the references, verify motion states, measure the matrix and compare prior sections. |
| 22 Dec 2026 | 4A C | See 4A files | 15/15 CSS sizes at DPR 1 without horizontal overflow or page errors. Three native 200% zoom checks passed. All 41 study images matched. Projects differences limited to the ruler and a few rounded video corner pixels. | Physical devices unverified | Check targeted results, diagnose failures, run all tests with one worker and verify the static export and prior overviews. |
| 22 Dec 2026 | 4A D | See 4A files | 31/31 references, 14/14 content, lint, typecheck, 6/6 build and static route inspection passed. 211/211 Playwright tests passed in 2.3m with one worker. Git diff check clean. | Physical devices unverified | Verify the review URLs, geometry and gallery links, finish docs/SKILLS_REVIEW.md, then check Git and wait for owner review. |
| 22 Dec 2026 | 4A E | See 4A files | 31/31 references, 14/14 content, lint, typecheck, 6/6 build, export, 211/211 browser tests with one worker, 15 viewport and three zoom checks passed. Git diff check clean. | Physical devices unverified | Await explicit owner visual approval of 4A. |
