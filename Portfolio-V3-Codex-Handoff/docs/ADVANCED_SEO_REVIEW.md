# 5C engineering report - Advanced SEO and global discovery

**Subsequent owner PDF review.** The [Semrush remediation](SEMRUSH_REMEDIATION.md) supersedes the initial snippet, graph image dimensions, social file generation, favicon and mobile lab observations below. Vercel domain approval remains pending.


Engineering complete. Owner review pending. Production verification remains open.

## Initial findings and scope

The previous clean tracked tree included Vercel Analytics, static case-study exports, a basic shared title/description and isolated study metadata. The public origin was absent from the application head. Planning documentation referenced a superseded commercial domain. The owner confirmed **https://techlead-ankan.in/** for all countries. Historical planning is superseded. The approved identity, local type, photography, splash, typography, demonstrations, section geometry, contact provider and case-study routes are preserved. Analytics now runs in the Vercel production build only. Plain static previews lack the Vercel analytics script. Deployments built outside Vercel need an explicit production environment if Analytics is intended.

## Canonical inventory and metadata

All entries below are static, self-canonical, English, index/follow and listed once. The description in each row is the actual emitted value.

| Canonical URL | Title | Description | Share image |
| --- | --- | --- | --- |
| https://techlead-ankan.in/ | Ankan Maity &#124; Python Backend Developer & Software Engineer | Ankan Maity is a Python backend developer in Kolkata, India. Explore his work with FastAPI and PostgreSQL, full-stack development experience and software case studies. | [PNG](https://techlead-ankan.in/social/home.png) |
| https://techlead-ankan.in/experience/cognizant/ | Insurance claims Â· Cognizant &#124; Ankan Maity | Built an insurance claim workflow during Pega Constellation training. The claim amount determines who needs to approve it. | [PNG](https://techlead-ankan.in/social/experience-cognizant.png) |
| https://techlead-ankan.in/experience/wild-by-nature/ | E-commerce Platform Transformation Â· Wild By Nature Global Private Limited &#124; Ankan Maity | Transformed a legacy PHP website into a modern MERN-based e-commerce platform, independently managing end-to-end development and deployment. Modernizing a legacy PHP system into a full-stack e-commerce platform with integrated authentication, payments, and administrative capabilities. | [PNG](https://techlead-ankan.in/social/experience-wild-by-nature.png) |
| https://techlead-ankan.in/projects/inventory-api/ | Inventory API &#124; Ankan Maity &#124; Python Backend Developer & Software Engineer | A product can sell out and still belong in the catalogue. The demo accepts zero stock but rejects a zero price. | [PNG](https://techlead-ankan.in/social/projects-inventory-api.png) |

The four social assets use 1200 - 630 local PNGs, the approved orange marker, owner byline and ruler. One card per route, including project technology labels. All originals remain private outside the export. Open Graph and X metadata contain the individual titles, descriptions, accessible labels and absolute URLs. There is no invented X account or stock headshot. Search platforms may shorten longer summaries or replace them with relevant excerpts.

## Static discovery and eligibility

- No-script Chromium parsed each exported HTTP document. Each has lang en, a single H1, one canonical and a main landmark. The personal name is rendered in two typographic spans. Home retains the approved professional introduction, Kolkata location, employer descriptions, project summaries, stack, workflow explanation, intended public contact links and links to both public profiles. The navigation landmark and labelled sections use native anchors. Both experience studies and the Inventory study are reachable before hydration. The project list also has a no-script version. Each study contains its heading, explanatory paragraphs and working return link. The splash is decorative. No client request, animation or playback gates these facts. Text samples with scripts removed are in crawl.json.
- The static sitemap contains exactly four canonical locations. Standard XML parsing succeeded. Query variants, fragments, private studies, fallback URLs and 404 are excluded. Robots allows normal search crawling and lists one sitemap. Explicit crawler exclusions are documented in the architecture. JS, CSS and public media remain available. The static 404 emits noindex. The SEO test found 13 unique internal HTTP targets including the four share images and three linked detail videos. The local running preview passed another 12 route/file checks and four image requests. No canonical uses a local server or preview hostname.
- Parsed JSON-LD connects the real owner, two configured public profiles and the personal website. The homepage adds ProfilePage with a Person main entity. Three detail pages each add WebPage, CreativeWork, a two-item BreadcrumbList and a contextual MediaObject. Primary images use ImageObject. SoftwareSourceCode is deferred while no public source is offered. No technical publication dates, unsupported credentials or video publication dates were guessed. Local graph/reference checks are complete. Schema.org Validator, Google Rich Results Test, public social platform fetches and actual Google/Bing eligibility remain unverified.
- The English .in origin supports global visitors. Indian country-code signals still apply. There is no country targeting by redirect, geographic restriction, invented translation or language-alternate markup. Use the same static HTML and public identity with AI retrieval systems. No service-specific need for llms.txt was identified.
- The static About photo has a descriptive location alternative, cropped proportional fill and its original 1920px source. The decorative contact graphic uses empty alt and the existing deferred load. The technical illustration retains its real SVG. The five local MP4 assets each retain one poster. Measured durations in seconds are Cognizant overview 21, Wild By Nature overview 9, Inventory overview/detail 20, Cognizant detail 21 and Wild By Nature detail 20. Inventory reuses one file. Existing independent playback, definitions, keyboard controls, accessible text and reduced motion passed regression. The demos are supplementary to written studies. No transcript was invented. Media measurements are in assets.json. See [architecture and media policy](SEO_ARCHITECTURE.md).
- The standard metadata formats and local crawler checks support discovery. No external search result, ranking, registration or field metric was verified.

## Quality gates

Node 24.7.0, static Next.js App Router, trailing slash export and the existing dependency lock. Sharp already present through Next is now a pinned direct build dependency. The final scripts use the same versions as the lockfile. Lighthouse 13.9.1 was used inside the ignored review lab. The local browser suite used one worker at a time with process-local Node memory controls.

| Check | Verified evidence |
| --- | --- |
| node tools/check-references.mjs ../Reference | 34/34 filenames and sizes |
| node --test tools/content.test.mjs | Existing 23/23 |
| npm run test:seo | Four new tests plus four exported pages. Includes injection safety, future publication, schema links and canonical origin checks |
| npm run lint and npm run typecheck | Passed |
| npm run build | 8/8 generated, reserved cleanup and PNG generation succeeded. Local Node emitted a nonfatal module-type warning |
| npm run test:e2e -- --workers=1 | 283/283 passed, 3.9 minutes, no exclusions |
| Cross-engine serial verification | 48/48 in 1.5 minutes. Sixteen checks per Chromium, Firefox and WebKit, including seven responsive cases and nine motion, reload, playback and skip-navigation cases. See compat.log for the exact filter |
| Chromium dimensions | 543 records across 38 sizes, 0 audit errors or horizontal overflow. 1,576 continuous and boundary probes without overflow |
| Native browser zoom | 120 measurements covering 100%, 125%, 150% and 200%, including 320px reflow |
| Content-only exports in disposable folders | Expanded studies 5 pages, restored 4, empty 1, experience empty 2, projects empty 3, expanded zoom 5. All passed the corresponding static audit. Expanded used a future project, employer, hidden Inventory and unpublished draft. No fixture content in the approved export. 225 measurements, 12 extra zoom cases and 14/14 mixed route HTTP checks |
| Primary screenshots | 29/30 exact against approved 5A evidence, one nine-pixel form edge delta at 2560?1440 in the same bounding box documented in 5B |
| Gallery | Four cards, eight Lighthouse HTML reports and 23 verified local links, inspected at 390 and 1440px |
| Git | No staging, commit, push or deployment. Whitespace check passed |

The initial browser run passed 273/283. Seven foundation checks and one project history check exposed the Vercel-only script returning 404 on local static hosting. Two metadata assertions correctly detected changes to the project summary and the full employer identity. The production guard and original field contracts resolved these. The first expanded fixture exposed identical summaries, now differentiated by study subject. The original browser assertions remain intact. No actual Web3Forms messages were sent. The original screenshot comparison retained the same nine edge pixels from 5B. The final social subtitle correction was restricted to the generated project card, followed by a fresh export audit and gallery verification.

## Lighthouse diagnostics

Local static server on loopback, isolated new Chromium instances, desktop preset and Lighthouse mobile simulation. Reports are linked in the [gallery](../artifacts/review/5c/index.html). Baseline diagnostic had a missing favicon 404. Added a 64px site icon and repeated all eight audits. Scores below are from the final local run. Production analytics, edge cache and field data were outside this test.

| Page | Device | SEO | Accessibility | Best practices | Performance | LCP ms | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| home | desktop | 100 | 100 | 100 | 100 | 404 | 0.0002 |
| home | mobile | 100 | 100 | 100 | 98 | 1654 | 0 |
| cognizant | desktop | 100 | 100 | 100 | 100 | 728 | 0.0002 |
| cognizant | mobile | 100 | 100 | 100 | 89 | 3706 | 0.0003 |
| wild-by-nature | desktop | 100 | 100 | 100 | 100 | 690 | 0.0082 |
| wild-by-nature | mobile | 100 | 100 | 100 | 91 | 3470 | 0 |
| inventory-api | desktop | 100 | 100 | 100 | 100 | 708 | 0.0002 |
| inventory-api | mobile | 100 | 100 | 100 | 89 | 3620 | 0.0006 |

All eight SEO, accessibility and best-practices scores reached 100. Mobile study performance remained below 95. Study LCP under mobile throttling, poster delivery, critical styles and cache headers are the main review items for a later authorized performance milestone. The homepage audit also flags the existing full-card link accessible name differing from all its visible text. The name identifies the employer and case-study action. Preserve the keyboard contract and assess speech input with the owner. Physical devices, Safari and screen-reader testing remain outstanding. A lab score is not a WCAG certification or production Core Web Vitals assessment.

## Owner actions and external status

[Identity strategy](PERSONAL_BRAND_AUTHORITY.md) prioritizes exact name searches, professional searches, broader backend discovery and real engineering examples. [Registration](SEARCH_ENGINE_REGISTRATION.md) covers preferred-host redirects, previews, TXT verification, Google and Bing, sitemap submission, URL inspection and baseline/7/30/60/90-day reporting. The .in apex is the only production target. At launch check Vercel production environment exposure, site protection, cached static assets, external profile links and any site verification method. No live production tokens were added. Actual external registration, redirects, DNS, indexing, live analytics, inbox and reply behavior remain owner-operated.

## Review and recovery

Use Node 24 from the application directory. Run npm run build, npm run test:seo, then npm run preview if stopped. Inspect [Home](http://127.0.0.1:4173/), [Cognizant](http://127.0.0.1:4173/experience/cognizant/), [Wild By Nature](http://127.0.0.1:4173/experience/wild-by-nature/), [Inventory](http://127.0.0.1:4173/projects/inventory-api/), [sitemap](http://127.0.0.1:4173/sitemap.xml) and [crawler rules](http://127.0.0.1:4173/robots.txt). View source with JavaScript disabled and inspect the gallery from disk. Allow the local static host to serve real 404s. Stop preview before Playwright uses port 4173.

Local evidence under artifacts/review/5c includes regression-results/.last-run.json, compat-results/.last-run.json, release-build.log, verified.json, crawl.json, assets.json, local.json, fixtures/, approved-after/log.json, after/measurements.json, sweep-after.json, zoom/log.json, scores.json and index.html. Screenshots and lab tools are ignored and excluded from deployment.

### Files changed

- src/content/site.ts, src/content/seo.ts
- src/app/layout.tsx, src/app/page.tsx, src/app/experience/[slug]/page.tsx, src/app/projects/[slug]/page.tsx, src/app/robots.ts, src/app/sitemap.ts
- package.json, package-lock.json, public/favicon.ico, tools/social.mjs, tools/audit-seo.mjs, tools/seo.test.mjs
- docs/SEO_ARCHITECTURE.md, docs/PERSONAL_BRAND_AUTHORITY.md, docs/SEARCH_ENGINE_REGISTRATION.md, docs/ADVANCED_SEO_REVIEW.md
- docs/EDIT_CONTENT.md, docs/CONTENT_ARCHITECTURE.md, docs/SPLASH_REVIEW.md, AI_HANDOVER.md, DEVELOPMENT_PROGRESS.md

### Sources and decision references

- [Next metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [robots convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots), [static sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) and [JSON-LD encoding](https://nextjs.org/docs/app/guides/json-ld).
- [Google Search Central overview](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [international domains](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [canonical consolidation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [AI features](https://developers.google.com/search/docs/appearance/ai-features).
- [Bing webmaster guidance](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [Bing sitemap documentation](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed), [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [OpenAI crawler roles](https://platform.openai.com/docs/bots), [Google crawler controls](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers), [Schema.org validator](https://validator.schema.org/).

Suggested Conventional Commit: `feat(seo): unify canonical identity and automate static search metadata`.

Stop for manual 5C review.
