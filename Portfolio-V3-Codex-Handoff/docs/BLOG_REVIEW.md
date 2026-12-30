# Engineering notes · local review

## BLOG-CORRECTION-01

### PDF page navigation

Review the [three-page owner PDF](http://localhost:4213/blog/how-failed-logins-reveal-existing-accounts/#media) and [four-page fixture](http://127.0.0.1:4221/blog/a-stale-read/#media). Arrows flank the preview from 700 CSS px and sit below the image on smaller screens. The expanded toolbar stays visible while scrolling. The counter announces changes. Left and right keys move between pages when focus is in the media section. Navigation stops at both ends. Escape restores focus to Expand and keeps the selected page. Without scripting, Open PDF and Download PDF remain available.

The static builder in `tools/blog-content.mjs` renders pages sequentially, releasing each canvas. `src/content/blog/types.ts` describes the generated posters. `src/components/blog/Controls.tsx` and `src/components/blog/blog.module.css` display the selected page. The first preview remains the listing image. Images and galleries do not receive PDF controls. Longer documents increase build time and disk usage. The browser only requests selected page images and the original PDF stays behind explicit links.

The updated `tools/blog.test.mjs` and `tools/check-blog.mjs` cover generated pages, deferred loading, boundaries, expansion, keyboard input, focus and other media. All 27 Node tests, lint, typecheck, static build, SEO and six-story and gallery browser checks passed. LI-004 passed seven viewport checks per engine in Chromium, Firefox and WebKit, including 320px, landscape and monitor. Both inline and expanded axe checks reported zero violations. An initial Firefox box measurement reported 43.999996px for a 44px button. The final check measures the DOM target and independently verifies no overlap. Evidence is in `artifacts/review/correction/pdf/`, including `local-check.log`, `touch.log`, engine logs and screenshots. LI-004 remains excluded from the public export.

The owner requested denser laptop and monitor layouts while retaining the approved phone grid. This report supersedes the size and spacing targets in the original guide and the historical review below. The owner still needs to check the physical devices at normal zoom.

### Local review links

- [Owner review](http://127.0.0.1:4223/blog/) includes four source entries. [LI-001](http://127.0.0.1:4223/blog/why-a-pending-task-had-a-completion-timestamp/), [LI-002](http://127.0.0.1:4223/blog/why-did-renaming-a-task-erase-its-due-date/) and [LI-004 with PDF](http://127.0.0.1:4223/blog/how-failed-logins-reveal-existing-accounts/) are drafts. The [local production export](http://127.0.0.1:4225/blog/) contains only [the owner's LI-003](http://127.0.0.1:4225/blog/valid-jwt-access-denied/). The owner and fixture use the same slug with different content in separate builds. No record, media, publication flag or date was changed by this correction.
- [Six-story grid](http://127.0.0.1:4221/blog/), [PDF](http://127.0.0.1:4221/blog/a-stale-read/), [gallery](http://127.0.0.1:4222/blog/login-response-times/) and [before and after screenshots](http://127.0.0.1:4224/). These loopback previews are isolated from production. Earlier 421x servers can still show old builds.
- Evidence is local under `artifacts/review/correction/`. Open `before/` and `after/` for the separate viewport PNGs and `measure.json` in each. Names combine index, drafts, article, LI-001 or LI-002 with width×height, e.g. `after/LI-001-1536x730.png`. The `-full` suffix includes the complete document and `-toc` isolates the sidebar. The smaller comparison sheets put the original on the left. Only full-resolution captures are linked in the gallery.

### Corrections and reasoning

- `src/components/blog/blog.module.css` bounds the previous 104px index heading, 46px card titles, 97.6px article heading, 42px sections, 21px paragraphs and oversized gaps independently. `src/app/blog/page.tsx` drops the attribute used to force narrow short titles. The shared grid uses the longest text in each row. It reserves no artificial desktop title height. Only listing titles and excerpts have three-line limits. LI-001's excerpt can shorten at 768 and 1280 CSS px. The complete article and full-resolution expansion remain available.
- The index retains its 1480px maximum. Contained previews replace fixed full-width portrait heights on larger screens. One row reserves 25rem for the header, filters, multiline text and clearance. At 1024px wide and 1216px tall or larger, each preview uses half the small viewport height less 22rem, bounded to 256–400px at default settings. This leaves room for two text blocks and their separator. A six-card stress check with three lines each of title and excerpt left 37.5px at 1536×730 and 47.6px at both target monitor heights. Extremely short or zoomed views scroll naturally. The 390px listing retains two 166px columns and its original heading.
- At 1536×730 the six-story first row moved from y1095 to y620 and the longer draft row from y1247 to y667. At 2560×1440 the second row moved from y2070 to y1236. The first LI-001 section ended at y805 before and y506 after on the laptop. The article shell caps at 912px, prose at 55ch. Full text lines measured 64–78 actual characters on the two desktop drafts. Expand still uses the original media.
- The inherited wrapping rule previously split three numbers on LI-001 and four on LI-002. The list shares an intrinsic number column through subgrid. Labels wrap independently and body heading numbers also stay intact. In `src/components/blog/Controls.tsx`, an 80px upper bound on the active threshold prevents short sections skipping ahead on tall screens. At a shared final scroll position the selected fragment wins. Hash changes update the highlight even without scrolling. The filter buttons now enable after hydration. A WebKit probe had reproduced early key presses before the filter subscription existed.
- `tools/check-blog.mjs` now verifies card geometry, row clearance, nonzero scroll restoration, heading bounds, independent number wrapping, active state and keyboard jumps on tall screens. `AGENTS.md` and [the design rules](DESIGN.md#editorial-layout-checks) preserve the standard. Both progress logs record recovery. Main portfolio UI, navigation, dependencies and deployment files were outside this correction.

### Measured geometry

Chromium, 100% zoom, DPR 1. Dimensions are actual browser CSS viewports in automation. The owner’s hardware viewport and OS scale remain unconfirmed. The index columns report the six isolated records. Header includes space through the first card top. Card is the first-row height. Ends are bottom coordinates from scroll zero. Draft end is the lower edge of the two owner cards. Type columns list H1 / H2 / body / label for the index and H1 / H2 / body / contents for LI-001. A dash denotes hidden copy. Article numbers on narrow layouts use the disclosure. Units are CSS px.

| Viewport | Index type | Header | Card | Preview | Full rows | Row ends | Draft end | LI-001 type | First section |
| --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- | --- |
| 320×568 | 48 / 17 / – / 12 | 280.6 | 243.2 | 170 | 1 | 523.8 / 803 / 1082.2 | 498.8 | 32 / 22 / 16 / 14 | 393.2–719.2 |
| 360×800 | 48 / 18.4 / – / 12 | 236.6 | 269.1 | 191.3 | 1 | 505.7 / 810.8 / 1115.8 | 526.3 | 32 / 22 / 16 / 14 | 384.3–710.3 |
| 390×844 | 48 / 19.9 / – / 12.7 | 238.2 | 291 | 207.2 | 1 | 529.3 / 857.8 / 1186.2 | 551.5 | 32 / 22 / 16 / 14 | 352.8–655 |
| 412×915 | 48 / 21 / – / 13.4 | 240.2 | 307.5 | 218.9 | 2 | 547.7 / 894.8 / 1241.8 | 571.2 | 32 / 22 / 16 / 14 | 357.8–660 |
| 768×1024 | 36 / 20 / 14 / 12 | 186.5 | 527.2 | 416 | 1 | 713.7 / 1288 / 1862.3 | 757 | 32 / 22 / 16 / 14 | 346–576.8 |
| 1280×620 | 38.4 / 21.1 / 14.5 / 12 | 167 | 333.9 | 220 | 1 | 500.9 / 866.8 | 546.2 | 36.8 / 23.8 / 16.4 / 14 | 251.8–490.2 |
| 1366×768 | 39.4 / 21.5 / 14.7 / 12 | 170.2 | 482.8 | 368 | 1 | 653 / 1171.1 | 698.9 | 37.7 / 24.1 / 16.6 / 14 | 259.8–500.6 |
| 1440×700 | 40.2 / 21.8 / 14.8 / 12.6 | 169.7 | 416.3 | 300 | 1 | 586 / 1034.5 | 632.5 | 38.4 / 24.5 / 16.7 / 14 | 257.1–500.1 |
| 1440×900 | 40.2 / 21.8 / 14.8 / 12.6 | 181.6 | 532.3 | 416 | 1 | 713.9 / 1287.6 | 760.4 | 38.4 / 24.5 / 16.7 / 14 | 273.9–516.9 |
| 1536×730 | 41.3 / 22.1 / 15 / 13 | 172 | 447.8 | 330 | 1 | 619.8 / 1101.2 | 667 | 39.4 / 24.9 / 16.9 / 14 | 260.2–506.1 |
| 1920×900 | 45.6 / 23.7 / 15.7 / 13 | 187.5 | 537.8 | 416 | 1 | 725.3 / 1304.4 | 775.3 | 43.2 / 26.6 / 17.6 / 14.5 | 328.8–586 |
| 1920×1080 | 45.6 / 23.7 / 15.7 / 13 | 201 | 537.8 | 416 | 1 | 738.8 / 1324.6 | 788.9 | 43.2 / 26.6 / 17.6 / 14.5 | 345.1–602.3 |
| 2560×1440 | 48 / 24 / 16 / 13 | 205.9 | 490.9 | 368 | 2 | 696.8 / 1235.6 | 747.5 | 48 / 28 / 18 / 15 | 362.3–625.7 |
| 2560×1300 | 48 / 24 / 16 / 13 | 205.9 | 420.9 | 298 | 2 | 626.8 / 1095.6 | 677.5 | 48 / 28 / 18 / 15 | 362.3–625.7 |
| 2560×1306 | 48 / 24 / 16 / 13 | 205.9 | 423.9 | 301 | 2 | 629.8 / 1101.6 | 680.5 | 48 / 28 / 18 / 15 | 362.3–625.7 |
| 3440×1440 | 48 / 24 / 16 / 13 | 205.9 | 490.9 | 368 | 2 | 696.8 / 1235.6 | 747.5 | 48 / 28 / 18 / 15 | 362.3–625.7 |

### Verification and recovery

Engineering checks passed. Physical device review remains open. See `artifacts/review/correction/current/` for the latest export and review evidence. The original table uses the six-story build and the two drafts present at the baseline. The first three current owner cards finish at y667 on the laptop and y748 on the monitor. LI-004 starts the next row. At 390×844 the additional category wraps naturally and the first row now ends at y596. Use `four-*.png` for the current owner grid, `public-*.png` for the single published record and `index-*.png` for the six examples. The original phone comparisons hold the input records constant.

#### Cold loads

The first 412×823 Lighthouse run exposed a font swap moving the reading column. The review story's median CLS was 0.17103 before the portfolio's existing Inter fallback was applied and 0.00021 after. The owner then added a different short title, LI-003. Holding back the font showed it growing from one line to two, moving the first section by 34.55px. The final article-only rule below 448 CSS px caps the title measure at 11em. It leaves the listing and global fonts untouched. `tools/check-blog.mjs` now holds back WOFF2 and checks title height and first-section position before and after the font loads.

With fresh Chromium contexts at 412×823 and DPR 1.75, the six-story lead and LI-001 through LI-004 each passed three delayed loads. All 15 retained title height and first-section position, with worst observed layout shift below 0.00046. LI-003 retained two lines and y351.36. LI-004 retained three lines and y385.91. See `initial-cold.json`, `current/cold.json` and `current/four-cold.json`. These checks cover specific titles and widths. Recheck future titles near a line break.

Three cold Lighthouse 13.9.1 mobile loads of the final local LI-003 export gave median LCP 1.061s, CLS 0, total blocking time 299ms, performance 94 and accessibility 100. The desktop fixture article previously measured 0.294s LCP and 0.00077 CLS. The unchanged listing measured 2.242s mobile and 0.552s desktop median LCP. See `public-scores.json`, `reading-scores.json` and `compact-scores.json` under correction. The simulated mobile profile uses 412×823 at DPR 1.75, 150ms RTT and 4× CPU slowdown. Blocking time varied from 133 to 335ms during concurrent local checks. This lab measure cannot establish production INP. The review builds intentionally use noindex.

#### Checks run from the application root

| Check | Verified outcome |
| --- | --- |
| `node tools/check-references.mjs "../Reference"`, `node --test tools/blog.test.mjs tools/content.test.mjs` | 34/34 inventory matches and 27/27 tests including ordering, eligibility, dates, LinkedIn URL safety, PDF preview and cleanup. |
| `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:seo` | Passed. 14/14 generation tasks, five SEO unit tests, four portfolio and two public blog pages, 16 internal targets. Verified the sitemap, metadata, canonicals, structured data, article image and exclusions. LI-004 arrived as a draft after the export. The selector returned exactly the same release data. The module-type warning is unchanged. |
| `node tools/blog-review.mjs --build-only` plus separate `--drafts` and `--gallery` builds | Optimized isolated exports with matching final blog CSS. The updated owner preview contains the four real entries. No fixture in the public export. |
| `node tools/check-blog.mjs ENGINE` and again with `--gallery` | Chromium, Firefox and WebKit each passed 48 route/size checks and both media suites. Includes filters, real scroll restoration, direct loads, keyboard, contents, copy link, no script, image failure, gallery order and PDF. |
| Local geometry and keyboard probes | Each engine passed 80 owner views at DPR 1.25 and 32 public views at DPR 1. Chromium also captured the six-story and owner comparisons. Keyboard jumps correctly selected the active section on short laptops and tall monitors. Every visible number stayed intact. |
| Accessibility and visual evidence | 16 native zoom combinations at 100%, 125%, 150% and 200%, reflow to 320 CSS px, eight fixture and six owner/public axe-core 4.14.1 scans with zero detected violations. Both downloaded PDFs matched source bytes. Ten matched-content phone screenshots were byte-identical. 464 image links checked. |
| `npm run test:e2e -- --workers=1` | Reused all 283 passing portfolio tests and the subsequent 33 navigation/responsive reruns. The later changes were blog-only. Reran the affected blog checks on final exports. See `regression.log`, `nav-final.log` and `current/`. |
| `git diff --check` and working tree review | No whitespace errors. Existing line-ending notices remain. No staging or release action. |

#### Resume and manual approval

1. The current local review helper runs with `node artifacts/review/correction/pdf-review.cjs` when ports 4221–4225 are free and its temporary builds still exist. It is an ignored evidence helper. If builds expire, run `npm run blog:review`, `npm run blog:review -- --gallery` and `npm run blog:review -- --drafts` in separate terminals on ports 4211, 4212 and 4213 respectively. For a fresh public preview run `npm run build` then `npm run preview` on 4173. The local gallery is separate from all public output.
2. On the laptop and monitor at 100%, record inner width and height and check complete row bottoms, margins, diagrams and body readability. Compare the six examples with the real four-entry preview. On the phone, check two columns, wrapped category controls and the full article with its contents disclosure.
3. Reload LI-003 cold. Jump to the last two sections with the keyboard, expand and close the image, copy the link and return. Check the LI-004 PDF and gallery slide controls. Confirm there is no portfolio ruler on blog routes. Check the portfolio return links and original ruler separately.
4. Await explicit owner approval before any new milestone or release. Physical devices, assistive technology and field metrics remain outside the local results.

## Historical integration evidence before BLOG-CORRECTION-01

The portfolio root is `Portfolio-V3-Codex-Handoff` under the Git workspace. The approved artwork and original LinkedIn files live outside it in `../Reference/Blog Page`. The source and existing builds were inspected before resuming. No incomplete components were found. The existing validation, record types, PDF rendering, Home CTA, article body, filters, gallery and static route generation were retained. The earlier screenshots and LCP baseline remain under `artifacts/review/notes/pre-compact/`.

## Owner review

- [Homepage with both CTAs](http://127.0.0.1:4211/) and [six-story index](http://127.0.0.1:4211/blog/)
- [Deletion article](http://127.0.0.1:4211/blog/two-requests-one-deletion/) and [PDF](http://127.0.0.1:4211/blog/a-stale-read/)
- [Ordered gallery](http://127.0.0.1:4212/blog/login-response-times/) in the separate seven-story build
- [Screenshot gallery](http://127.0.0.1:4214/) with 45 local images. Full-size comparisons show the approved PNG on the left. The grey area below the shorter capture belongs only to the comparison sheet.

These are isolated loopback previews. The local review server uses the temporary build paths recorded in root.txt and gallery-root.txt. If those folders expire, use the npm review commands in [Edit content](EDIT_CONTENT.md#publish-an-engineering-note). The screenshots and diagnostic helpers are ignored local artifacts. No private references, test reports or mail credentials are required by the published blog. No live form delivery was tested.

## Design decisions and differences

The later reading-mode instructions override the footer and phone grid in the original handoff. PortfolioNavigation omits both the floating button and the entire section ruler from the blog document, including with script disabled. The two original SectionRuler files match Git. The portfolio retains all six destinations and the separate floating link. The label beside the orange square is static text. The only return action in the index header is Back to Portfolio. Articles pair Back to Blog with Copy link. On this page is a contents list for that article only, collapsed below 1024 px. No replacement portfolio menu is present.

The native index reference measures 2880 × 3940. The 1440 CSS px capture at DPR 2 measures 2880 × 3770. The reference heading starts at y190 and the capture at y191. The first poster ink starts at y1103 and y1104 respectively. Both second rows start their artwork at y2704. The 2480 × 4520 article reference compares to 2480 × 4344 at 1240 CSS px and DPR 2. The SQL panel begins at y1728 versus y1736. Poster detail begins about 16 physical pixels earlier. Removing the ruler and retaining safe bottom padding accounts for most of the height change. The code uses local Inter and the existing monospace stack, so metrics, antialiasing, rule positions and some text wraps differ. Responsive compression changes poster pixels. No screenshot serves as page UI.

- At 1024 px and above the grid has three columns and caps at 1480 px. The article shell caps at 1120 px. Tablets keep two cards and their excerpts.
- Below 700 px the same cards show only category, linked title, contained thumbnail and any PDF or gallery count. Titles reserve two lines and clamp at three. The full title stays in the link and article. On a 390 px phone the columns measure about 166 px each, with a 19.5 px gap. At 320 px the filters wrap and the two 136 px thumbnails remain aligned. The entire card is a target.
- The article retains full text, reading time, optional verified dates, ordered blocks, optional takeaway, source link and next eligible article. The supplied references do not verify a live post URL or dates. They are omitted from the samples. The four-page document uses the supplied page-one preview. A separate automated test generated the first page from the PDF without that preview. Open PDF delegates to the browser. A summary and file download remain available on phones without a PDF viewer.
- The floating portfolio tab occupies only the outside gutter. Its narrowest visual width is 22 px, below the preferred 44 px square. It is tall and separated from other targets. The main Home CTA also links to Blog. Home differences at 390, 1440 and 2560 were confined to the two new links, with 745, 937 and 1348 changed pixels respectively.

## Checks and evidence

Commands run from the app on Node 24.7.0 and Next 16.5.3. Paths below are relative to `artifacts/review/notes/`.

| Check | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 34/34 original inventory entries. Blog inputs checked separately by exact name and actual media preparation. |
| `node --test tools/blog.test.mjs tools/content.test.mjs` | 26 passed, including 23 portfolio tests. Covers 0, 1, 2, 3, 4 and 6 eligible entries, time filtering, validation, PDF generation and managed output cleanup. |
| `npm run lint`, `npm run typecheck`, `npm run build` | Passed. 14/14 Next generation tasks and postbuild completed. The empty collection parameter was removed. Node reported its existing module-type warning. |
| `npm run test:seo` | Five unit tests, four portfolio pages, empty blog index and 15 internal targets passed. The six-story export passed a separate audit of seven blog pages and 22 targets. |
| `node tools/blog-review.mjs --build-only` and again with `--gallery` | Both isolated optimized builds passed. The Windows review sandbox uses the installed modules through a junction and Next webpack. The real npm production build uses Turbopack. |
| `node tools/check-blog.mjs ENGINE` and again with `--gallery` | Passed with chromium, firefox and webkit. 36 route/size checks per engine, 108 total. Includes deep links, reload, unknown route, keyboard and touch, filtering and history, denied and successful clipboard, disclosure, media recovery, modal Escape and focus return, ordered slides and script-disabled HTML. |
| `npm run test:e2e -- --workers=1 --output=artifacts/review/notes/compact-suite` | 283 passed in 5.0 minutes with one worker. See compact-regression.log. Existing CTA selectors now address the Work link explicitly and also verify the adjacent Blog CTA and new tab order. |
| Local verification helpers | 80 portfolio views, 16 native Chromium zoom checks, eight axe-core 4.14.1 WCAG A/AA scans with zero detected violations. Long title and code stress, modal focus containment and a byte-identical 10,361,691-byte PDF download passed. |

The engine versions were Chromium 161.0.8219.4, Firefox 162.0.1 and WebKit 27.2. Viewports were 320×640, 360×740, 390×844, 430×932, 667×375, 699×820, 700×820, 768×1024, 844×390, 1023×768, 1024×768, 1280×720, 1366×768, 1440×900, 1536×730, 1920×1080, 2560×1440 and 3440×1440. Native zoom covered 100%, 125%, 150% and 200% at outer sizes 1440×900 and 640×1280. Both pages reflowed at 320 CSS px. See the engine JSON, zoom/log.json, clearance.json, accessibility.json, compact-paths.log, compact-compare.log, index-compare.png and article-compare.png. The gallery includes full-page views at the five requested sizes and additional transitions, Home before and after, the six portfolio sections, form and three case studies.

## Performance

Three cold loads per route and mode on the isolated optimized export served locally with gzip for HTML, CSS and JS. Lighthouse 13.9.1 with headless Chrome 159 used simulated throttling. Mobile used 412×823 at DPR 1.75, 150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown. Desktop used 1350×940, DPR 1, 40 ms RTT, 10,240 Kbps and 1× CPU. Each column is a median. See compact-scores.json and compact-*.report.html.

| Page | LCP | CLS | Total blocking time | Performance | Accessibility |
| --- | ---: | ---: | ---: | ---: | ---: |
| Index mobile | 1.516 s | 0.00089 | 159 ms | 98 | 100 |
| Index desktop | 0.563 s | 0.00173 | 23 ms | 100 | 100 |
| Article mobile | 1.065 s | 0 | 185 ms | 97 | 100 |
| Article desktop | 0.296 s | 0 | 49 ms | 100 | 100 |

The prior comparable mobile index median was 2.623 s. The first poster was the LCP resource. Its old 90vw slot selected a 672 px AVIF, transferring 67,597 bytes. The compact 43vw slot and added 240/360 px variants allowed a 360 px candidate at 27,368 bytes in the mobile lab. The browser still gets an eager high-priority responsive preload, with larger renditions available. The three new mobile samples were 1.516, 1.512 and 2.223 s. The composition and removal of the ruler also changed, so the gain cannot be attributed to image bytes alone.

The 45 AVIF previews measured 6,025–87,341 bytes and the nine WebP fallbacks 31,978–93,756 bytes, below 180 KB each. Full-size media measured 122,898–609,578 bytes and loads on expansion. The PDF loads on explicit action. In the same seven-story build the index and article added 2,631 and 2,633 gzip bytes of route-only external scripts compared with Home, below 40 KB. Total compressed external script bytes were 197,515 and 197,517 including shared framework code. These measurements exclude inline HTML. No PDF renderer runs in the browser.

## Publication boundaries

The approved domain remains https://techlead-ankan.in. The production records array is empty. The release keeps a noindex listing with its return link and the existing four sitemap entries. No draft article, sample media, future route or reserved fallback was found. The static checks matched exact path case for 16, 201 and 245 references in the release, six-story and seven-story exports on Windows. A temporary one-publication test used a synthetic clock, verified the article canonical, BlogPosting, lastmod, media and sitemap, and scanned 70 text files for draft and future leakage. It did not edit the real publication array. No RSS route existed in the recovered app. The existing sitemap and robots behavior was retained. Git whitespace checks passed. The work remains unstaged and uncommitted.

Lighthouse SEO was 69 in intentionally noindex local reviews. No public Rich Results Test, indexing, canonical-host redirect, Search Console, real-user LCP, INP or CLS was verified. Physical Safari and Android testing, screen-reader sessions, live LinkedIn destinations and actual mail delivery remain outside the local evidence. Keep the existing 5C apex/www review hold. No DNS, hosting settings or production accounts were changed.

## Changed paths

- Root and docs include `.gitignore`, `package.json`, `package-lock.json`, `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, `docs/EDIT_CONTENT.md` and `docs/BLOG_REVIEW.md`. The PDF build tool is a development dependency.
- App files are `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/blog/{layout.tsx,page.tsx,[slug]/page.tsx}`, `src/lib/blog.ts` and `src/content/blog/{types.ts,posts.ts}`.
- Shared UI includes `src/components/AnkanSplash.tsx`, `src/components/sections/Home.tsx`, `Home.module.css` beside it and `src/components/blog/{BlogButton.tsx,BlogButton.module.css,Controls.tsx,Typography.tsx,blog.module.css}`.
- Verification and tooling include `tools/{audit-seo,finalize-export,blog-content,blog-review,blog.test,check-blog,prepare-blog}.mjs`, `tools/fixtures/blog.ts` and `tests/e2e/{navigation,responsive}.spec.ts`.

## Manual acceptance

1. Review Home and the floating link on phone, laptop and monitor. Check the form, ruler and case-study media remain unobstructed.
2. Open Blog, use a filter and tap the thumbnail. Check two compact phone cards, two full tablet cards and three larger-screen cards per row.
3. Read an article, follow section links, copy its URL and expand the poster. Test Back to Blog, browser Back and Back to Portfolio. Check that no portfolio controls appear while reading.
4. Try the gallery and PDF. Approve editorial text, real dates and any LinkedIn links separately before publishing. Follow [the editing guide](EDIT_CONTENT.md#publish-an-engineering-note).

Suggested commit after approval — `feat(blog): add reusable static articles and compact responsive listings`.
