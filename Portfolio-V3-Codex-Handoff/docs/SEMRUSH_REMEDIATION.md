# Milestone 5C · External SEO findings and mobile response

Owner evidence: Free SEO Checker PDF under docs, identical SHA-256 to the Downloads copy. This file belongs to the owner and remains outside the generated export. The supplied report audits the **www** homepage. It reports 36/100 overall, 11 critical and two minor issues, on-page 75%, technical 50%, off-page 0%, social 20% and speed 99/100. These are the tool's own measurements. The PDF provides neither a failing schema field nor the failing mobile element, interaction trace or visit population. The approved public URL is **https://techlead-ankan.in/** worldwide.

## Findings and decisions

| PDF observation | Disposition and evidence | Local change and result | Production action |
| --- | --- | --- | --- |
| Canonical issue | Genuine. Apex HTTPS sends 308 toward www even though all four served HTML canonicals and OG URLs identify the apex. Non-www HTTP currently goes through two hops. | Preserve the single owner-approved origin. All four static canonicals, page IDs, graph media, icons, card links, sitemap and robots use it. | Owner must correct hosting direction. No DNS, Vercel domain, redirect or deployment actions made. |
| Structured data critical | A concrete vocabulary range mismatch exists on every page. The PDF omits its failing field, so attribution to the scanner is uncertain. | ImageObject width and height had plain integer values. Both now use typed QuantitativeValue with value and px unitText. Added the image URL beside contentUrl and restricted sameAs to the two configured professional labels. | After publishing, rerun Semrush and validate the delivered HTML with both external tools below. |
| Mobile friendliness 1/3 | Exact cause unverifiable. The current export already has a responsive viewport and supports browser zoom. One apparent 19px arrow has a 44px clickable pseudo-element. | Preserved composition. 48 route and viewport combinations passed. No horizontal overflow or missing alt. No measured interactive target below 24px after hit-area accounting. | Inspect actual Safari and Android zoom, text settings and keyboard. Repeat the same Semrush audit after canonical consolidation. |
| INP 673 ms | Poor if representative. The PDF does not identify its data source or affected control. Local interaction trials did not reproduce that delay. | Restrict navigation rediscovery to added or removed sections. Schedule noncritical workflow frame updates as transitions. Detail poster discovery now starts in HTML. See lab figures below. | Check CrUX and Search Console INP after release. Collect consent-appropriate real-user attribution only if separately authorized. |
| Favicon missing | The hosted www URL already returned a 64×64 ICO, 1417 bytes, HTTP 200. Its apex counterpart redirects. The original page lacked an explicit icon declaration. | Added absolute canonical icon declaration with MIME type and size. Export audit checks the ICO header and link on each route. | Verify direct apex 200, public crawl access and the rendered icon. Search result refresh remains external. |
| Image alt | Hosted HTML has two informative alternatives and one intentional empty alternative for the decorative contact cable. The landscape photo describes the actual bridge. | Added explicit presentation semantics to the decorative artwork, retained empty alt and preserved descriptive API and Kolkata text. Audit fails on an absent alt attribute. | Check the released HTML and accessible tree. An automated scanner may still count a decorative empty value. |
| Description 167 characters | Confirmed in the prior export. Search engines can rewrite snippets and have no fixed character guarantee. | The new editable 122-character summary retains the name, role, city, country, technologies and full-stack case-study focus. Social, graph and HTML descriptions agree. | Request a recrawl only after the new page is public. |
| LinkedIn, GitHub and missing networks | LinkedIn detected by the audit. GitHub API returned 200 and a matching public name. LinkedIn normalized the slash with 301 and responded 999 to automated retrieval. | Both configured links occur in crawlable Contact markup and Person.sameAs. GitHub and LinkedIn match the existing content settings. No other social accounts introduced. | Owner should confirm the LinkedIn destination while signed in. X, YouTube, Instagram and Facebook are optional. |
| Backlink and authority data unavailable | The PDF reports N/A for authority and backlinks. Missing third-party data does not establish a count of zero. | No fabricated off-site signals. Maintain the [identity strategy](PERSONAL_BRAND_AUTHORITY.md). | Use authentic public profile and project references when approved. |
| DOM size unavailable | Measurement missing. It cannot demonstrate an oversized DOM. | Checked layout, interaction timing and Lighthouse traces with real content. No content removed. | Recheck the tool on the final host. |

The PDF also reports LCP 0.5s, FCP 0.4s, CLS 0, Speed Index 1.4s and TBT 21ms. Those results came from different conditions than the local lab. A new Semrush score and live Core Web Vitals remain pending.

## Read-only host investigation

- HTTP apex redirects 308 to HTTPS apex, then 308 to HTTPS www. HTTP www redirects 308 to HTTPS www. HTTPS www serves all four pages with 200. The detail paths and a project selection query were preserved in the HTTP Location response. The project query canonical remains the homepage.
- The XML file on www lists the four apex pages in export order. The crawler file on www advertises https://techlead-ankan.in/sitemap.xml and the wildcard permits search. Both apex crawler files currently redirect. The same alias serves the icon and the Vercel analytics script. The returned script was inspected by status only. Local static previews skip that Vercel script. No live analytics data or owner dashboard was accessed.
- All four advertised share images currently return a redirect at the apex followed by a www 404. The previous build rendered images only after Next completed route discovery. Hosting adapter packaging or an older release could explain the discrepancy. The actual deployed revision remains unknown. In this revision src/app/social/[card]/route.ts statically emits all approved PNGs as discoverable build routes. tools/social.mjs now checks the rendered output. No backend or duplicate preview copy is required. Check the deployment output and the final image responses before opening graph re-scrapes.

## Manual hosting correction requiring separate approval

1. In Vercel Project Settings → Domains, check that both hosts belong to this production project and have valid certificates. Record the existing rule for rollback. Verify whether another provider or edge rule applies. Confirm no other unrelated hosts are affected.
2. Remove the apex redirect pointing to www and set the apex to serve the production project directly. Check it serves 200 before assigning any reverse redirect. Configure www to permanently redirect to the HTTPS apex, preserving URL paths, slash convention and query. Do not put a contradictory rule in the app. A host-level setting takes effect before a static export can respond.
3. HTTP should converge on the same apex in as few hops as the provider permits. Test /, /?project=inventory-api, both employer studies, /projects/inventory-api/, robots, sitemap, favicon and all /social/ PNGs. Confirm 200 for the direct HTTPS apex and a permanent redirect for www, genuine 404 for unknown addresses, no cycles and no inherited noindex. If the new host fails, remove its reverse redirect before restoring the old primary.
4. The observed www and apex already resolve over TLS. DNS record edits are unnecessary unless the approved hosting dashboard explicitly identifies a missing or misdirected record. Use the provider's displayed values only. Preserve email and other records. Keep the canonical .in hostname global and the same language for all countries.
5. Once authorized and live, run Google URL Inspection, verify the user and Google-selected canonicals, submit the apex sitemap in Search Console and Bing and review social preview fetches. Avoid submitting the alias or a preview. Re-run Semrush on the final host.

## Structured data evidence

Compared the four live graphs to the four exported graphs against the current [Schema.org vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld). The eight raw integer image dimensions in the live graphs are range mismatches under [width](https://schema.org/width) and [height](https://schema.org/height). Every local graph now has 1200 and 630 encoded as quantitative pixel measurements. A simple vocabulary checker also flags six breadcrumb item URL strings because it interprets values as literals and expects Thing. Google explicitly documents URL strings for [ListItem.item](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). Those links are the actual root and detail addresses. All four exported graphs parse, have connected IDs, and retain the profile's Person, WebSite, ProfilePage, authored WebPage/CreativeWork pairs and study trails.

The Person remains the primary subject of the overview. Its professional role is descriptive. No placeholder portrait, invented dates, employment assertion, ratings or unsupported video claims were added. A valid generic CreativeWork does not necessarily qualify for a search enhancement. Check [Schema Markup Validator](https://validator.schema.org/) for vocabulary and [Rich Results Test](https://search.google.com/test/rich-results) for [Google-supported features](https://developers.google.com/search/docs/appearance/structured-data/profile-page). External acceptance or a specific Semrush diagnostic cannot be inferred from the local audit.

## Interaction trace and mobile inspection

Chromium on loopback used 4× CPU throttling and touch at five widths. Event Timing recorded interaction IDs at a 16ms threshold while traversing all six sections, changing projects, opening the form, typing and dismissing. External fetches and submissions were blocked. The table uses the worst observed interaction duration per journey in milliseconds. Each is a single local observation. No public messages were submitted.

| Viewport | Before | After |
| --- | ---: | ---: |
| 360 | 80 | 96 |
| 390 | 80 | 64 |
| 844 | 104 | 72 |
| 768 | 72 | 72 |
| 1440 | 64 | 72 |

The maximum went from 104 to 96 ms and the median of the five journey maxima from 80 to 72 ms. The 360 and 1440 runs were slower. Differences between individual runs can reflect scheduling and machine load. The largest startup task remained 438 ms after changes, down from a measured peak of 495 ms. Initial hydration and resource contention can delay early taps. Home loads the production-only Vercel script on the hosting platform, which is outside this lab. The hosted script URL returned HTTP 200. No analytics queue, tracking ID or provider setting was changed.

Before the edits, the heaviest observed control involved switching project tabs. Native history and keyboard focus remain synchronous. Skills was refreshing each 30 Hz diagram frame at normal update priority. Transition priority now allows discrete input to interrupt visual work. The navigation observer previously reconnected section measurements after every subtree insertion, including animated signals and validation feedback. It now rediscovers sections only when section elements change. Resize, scroll and dynamic content observation remain active. Existing overview eligibility, motion preferences, independent pause and hydration behavior remain in place. No new client dependency or timer was added.

These interactions are a local response proxy. They exclude unobserved shorter events, mobile OS contention, actual provider timing and cross-origin frame delays. A few lab journeys cannot establish a field INP percentile or the cause of the original 673ms. Review 28-day mobile and desktop p75 at the page or origin level when enough field data exists. Use 200ms or less as the goal. When slow interactions persist, inspect the event target, delay before processing, handler work and delay to the next paint. Compare startup, media, project and keyboard behavior before considering further changes. See [web.dev INP](https://web.dev/articles/inp).

Seven phone portrait sizes, three landscape sizes, one tablet and a desktop were exercised on all four routes. mobile.json records the actual CSS dimensions. 642 rendered controls were examined across repeated views. The viewport is width=device-width, initial-scale=1. Browser scaling is unrestricted. Sizing ranged down to 12px for secondary details. Home inputs and textareas at all tested sizes were 16px or larger. No changes to the approved type scale. The short ruler uses its existing accessible internal scroll. Lighthouse target-size passed all four mobile reports. Automated hit-area measurements include the arrow extension. They cannot replace a physical touch or screen-reader review.

## Local performance changes

Earlier study Lighthouse traces identified the video as the largest painted element. The previous player waited for hydration and intersection before discovering the poster. The local detail export now declares the existing WebP on the video plus one high-priority image preload. The homepage retains zero detail hints. Unseen overview players keep their existing lazy behavior. No extra MP4, duplicate poster or playback clock was introduced.

Local Lighthouse 13.9.1 using 5C's static harness and the same simulated categories. Baseline is the previously recorded local review. All eight current runs returned 100 for SEO, accessibility and best practices. Reports under artifacts/review/5c-remediation/ link from index.html. LCP is in ms.

| Route and mode | Prior performance | Current performance | Prior LCP | Current LCP | SEO | Accessibility | Best practices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| home desktop | 100 | 100 | 404 | 404 | 100 | 100 | 100 |
| home mobile | 98 | 96 | 1654 | 1654 | 100 | 100 | 100 |
| cognizant desktop | 100 | 100 | 728 | 445 | 100 | 100 | 100 |
| cognizant mobile | 89 | 96 | 3706 | 2029 | 100 | 100 | 100 |
| wild-by-nature desktop | 100 | 100 | 690 | 444 | 100 | 100 | 100 |
| wild-by-nature mobile | 91 | 98 | 3470 | 2029 | 100 | 100 | 100 |
| inventory-api desktop | 100 | 98 | 708 | 524 | 100 | 100 | 100 |
| inventory-api mobile | 89 | 92 | 3620 | 2704 | 100 | 100 | 100 |

Mobile study LCP improved on all three routes in these samples. Inventory remains below the requested 95 performance goal, with LCP around 2.7s and 201ms total blocking time. Further work on film delivery or the browser runtime belongs in a separately approved optimization pass. Home performance varied by two points. The studies had near-zero CLS. Individual scores vary by machine, lab settings and traffic. They cannot be equated with Semrush's mobile checklist or live field responsiveness.

## Social and canonical release checks

The app still links the same public profiles and exposes one connected Person across all four pages. GitHub supplied a matching name and the Semrush report detected the configured LinkedIn address. LinkedIn's automated block limits proof of ownership. Owner confirmation remains authoritative. No offline signals were invented. Profile references appear in the public footer and the entity graph. No training crawler policy was changed.

Serve the export locally using npm run preview. Stop any preview on port 4173 before starting Playwright. Run npm run build, npm run test:seo, npm run lint, npm run typecheck, node --test tools/content.test.mjs and npm run test:e2e -- --workers=1. The owner PDF remains untracked. [Local evidence](../artifacts/review/5c-remediation/index.html) includes hosted observations, timing data, snapshots and eight full reports. Raw data was collected over normal GET requests and local static pages. No search engine submission, DNS update, release, staging or commit occurred.

Further guidance: [Google snippets](https://developers.google.com/search/docs/appearance/snippet), [canonical consolidation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search), [decorative images](https://www.w3.org/WAI/tutorials/images/decorative/), [owner release guide](SEARCH_ENGINE_REGISTRATION.md).

## Verification and recovery evidence

- Local action-ready production build generated 12/12 static entries with the four PNGs explicitly listed. Sharp verified the PNG files against the 1200 by 630 card dimensions. All four PNG SHA-256 values match the previous rendering path. The release changes where the build packages them. Raw HTML build hashes varied between exports. All 30 primary rendered captures matched the 5C review exactly.
- Production content 23/23, SEO unit checks 5/5, static no-script audit 4/4, 14 HTTP targets and blocked fallback checks passed. Tool checks include canonical identity, connected graph nodes, image dimensions and file structure, explicit icon, viewport and alternative text. Native-host preview passed an independent 14 URL/status checks including unknown paths and the four PNG MIME types. Lint, type generation, TypeScript, static build and whitespace passed.
- The original 283 Chromium browser cases passed serially in 4.3 minutes. The 48-case compatibility suite passed on Chromium, Firefox and WebKit serially in 1.8 minutes. That run exercised the complete page and interaction changes. The subsequent social-only packaging change was verified by a fresh export, unchanged image bytes, 30 final screenshot pairs, static SEO and route checks. No UI test expectations were changed.
- Temporary content checks in isolated copies generated the expected static study and image sets. The added, restored, empty, experience-empty and projects-empty builds passed 5, 4, 1, 2 and 3 page audits respectively. All 225 content fixture views and 14 mixed route status checks passed. No fixture records entered the actual portfolio.
- The report lab is local and ignored by Git. Open artifacts/review/5c-remediation/index.html from disk. live.json, www.json and assets.json are the read-only hosting observations. vocabulary.json is the raw schema range screen with the documented URL exception. See before.json, after.json, mobile.json, scores.json, eight report HTML files, final-graph.json and approved-after/log.json. The audit excludes inbox delivery, private dashboards, real-user field scores, Google/Bing registration, live deployment and future milestones. The rerun should be compared with the supplied PDF only after authorized release.
