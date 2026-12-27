# Owner-operated launch checklist - Milestone 7

Only production URLs on https://techlead-ankan.in/ may be submitted. All live actions require separate authorization.

## Release prerequisites

- Confirm domain ownership, TLS and hosting project. Use one permanent redirect hop to the HTTPS apex for HTTP and www, preserving valid path and query. Configure an explicit alias rule on the production Vercel project for the public deployment hostname. Verify no redirect loops, no blocked assets and trailing slashes on directory routes. Map old URLs to the matching work only on origins you actually control. Retired pages with no replacement should return 404 or 410.
- Protect development and preview hosts with deployment protection and verify X-Robots-Tag noindex on publicly reachable previews. The production export itself is indexable. Remove inherited preview restrictions from the canonical host. Never rely on robots.txt for privacy.
- Fetch https://techlead-ankan.in/robots.txt and https://techlead-ankan.in/sitemap.xml, the four canonical pages and every card with a normal browser. Confirm HTTP 200, correct content types, no auth wall or noindex, a real 404 on unknown routes and no preview host in metadata. Verify Vercel production Analytics separately.

## Google Search Console

1. Sign in to the owner's Google account. Add a Domain property using techlead-ankan.in without scheme or path. Copy the account-generated TXT record into the authoritative DNS provider only after launch authorization. Preserve existing records. Wait for propagation, verify ownership and retain the record. Limit account access to authorized people.
2. Submit https://techlead-ankan.in/sitemap.xml once. Check fetch status and the URL count. Inspect each canonical with Live Test and rendered HTML. Confirm crawler access, successful fetch, page resources and selected canonical. Request indexing for the homepage and each important published study after verifying it. Avoid repeated requests.
3. Check Page indexing for duplicate canonical, excluded, blocked, soft-404, crawled and discovered states. Review Enhancements, rich results, URL Inspection, security and manual actions. Test the graph in Schema Markup Validator and Google Rich Results Test. A supported feature may remain ineligible even after a valid parse. Monitor Core Web Vitals when enough field data exists.

## Bing

Add https://techlead-ankan.in/ in Bing Webmaster Tools. Import the verified Search Console property if permitted, or follow the displayed DNS verification procedure. Submit the same canonical XML file in Sitemaps. Inspect each page, review crawl reports and Site Scan, and use URL Submission for meaningful changes. For this low-frequency static portfolio, manual submission plus a sitemap is sufficient. Consider IndexNow later for frequent real additions, changes or removals with a verified host key. Never submit to an API from the UI or send unchanged URLs on each build.

## Measurement

Record an initial baseline immediately after launch, including the launch date, release revision, indexed count, submitted URLs and unresolved errors. Use Search Console and Bing separately. Export impressions, clicks, CTR, average position, indexed pages, technical errors and search appearance by landing page, device and country. Split exact name, alias and other branded searches from non-branded technology and study queries. Review web, image and video views where available. Record organic landing pages separately from direct and social traffic. Never treat missing or anonymized queries as zero demand.

- **Day 7** - Check sitemap processing, canonical selection, host redirects and discovery of all studies.
- **Day 30** - Review branded impressions and clicks, non-branded queries, study landing pages, device splits and source links. Establish the first complete period.
- **Day 60** - Compare equal windows, identify countries outside India and inspect useful queries with weak snippets or technical exclusions.
- **Day 90** - Compare the prior periods, identify articles and references generating relevant interest, review field performance if available, plan the next editorial cycle. Continue monthly.

Location, language, device, time and personalization affect results. Average position is an aggregate. No ranking, eligibility, indexing or AI citation is guaranteed.

Official resources: [Google verification](https://support.google.com/webmasters/answer/9008080), [canonical consolidation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Bing Webmaster Tools](https://www.bing.com/webmasters/), [Bing sitemaps](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed), [IndexNow](https://www.indexnow.org/documentation).

## 5C external audit follow-up

Owner approval required before changing hosting. The live apex redirected to www at inspection, conflicting with all four apex canonicals. Verify direct 200 for the apex before redirecting www to it. Check the icon and each listed card after release. See [Semrush findings and safe host order](SEMRUSH_REMEDIATION.md).
