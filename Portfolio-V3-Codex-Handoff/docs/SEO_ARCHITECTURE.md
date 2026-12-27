# Portfolio search architecture

## Source of truth

The only website origin is https://techlead-ankan.in. The owner correction supersedes earlier planning. Keep the root slash and the final slash on directory routes. Files including PNG, MP4, robots.txt and sitemap.xml have no final slash. The public site is one English portfolio by Ankan Maity in Kolkata, West Bengal, India. Techlead Ankan is a public brand, not a job title. The visible profession and editable full name come from src/content/site.ts. Descriptions use approved copy and existing case summaries. Project descriptions retain the technical study introduction. A lengthy summary may be shortened by a search engine. Preserve complete meaning when editing.

| Module | Responsibility |
| --- | --- |
| src/content/seo.ts | Single HTTPS origin, public studies, path, title, description, sharing asset, canonical, author, indexing policy and graph |
| src/app/layout.tsx | English document, shared metadataBase and production-only Vercel Analytics |
| src/app/page.tsx and both [slug] pages | Native static metadata and escaped JSON-LD. Each route resolves the same record as its visible article |
| src/app/sitemap.ts and robots.ts | Force-static metadata conventions. No runtime handler, invented modification dates, priority, change frequency or verification code |
| tools/social.mjs | Postbuild checks for missing or stale PNG files and size. src/app/social/[card]/route.ts generates each PNG statically during Next build |
| tools/audit-seo.mjs | Parse XML, inspect static HTML with JavaScript disabled and check served assets, links, excluded paths and graph identifiers |

Use npm run build to run preflight, Next static export, reserved directory cleanup and social output verification in order. Run npm run test:seo against that result before publication. A build from next build alone omits postbuild work. The audit fails on missing fields, duplicate titles, descriptions or canonicals, invalid origin, tag disagreement, missing or incorrectly sized cards, missing static study links, invalid XML, incorrect robot policy, bad section links and unexpected status codes. Existing content checks reject invalid slugs, duplicates and bad media. The local ignored lab contains the longer fixture harness and review captures. The export should be served from out alone.

## Identity graph

https://techlead-ankan.in/#person is the permanent person identifier. https://techlead-ankan.in/#website identifies the English site. Every page has its own #page. The profile is about one person and links only the public profiles returned by contact.socials. Inspect these for actual identity before adding a new profile. Keep the public role separate from an employment claim. Home provides Person, WebSite and ProfilePage. Each detail adds WebPage, authored CreativeWork and a two-step BreadcrumbList. A project demonstration describes a case study. Neither source code access nor an article publication date is assumed. Referenced media URLs and ImageObject URLs resolve from the same origin. The graph is stringified with less-than signs escaped to prevent closing a script from content. A valid graph provides machine-readable relationships. Search engines decide what to display.

## Publication and variants

Create a visible item using the example in EDIT_CONTENT.md. Include its real slug, title, summary, study title, intro, sections and playable local asset with a description. Set the experience role and published flag. Projects opt out via published false. Inspect the first selected project and the no-script list. The static links are the discovery source even for additional projects behind tabs. Every published study receives a path, page title, author, graph, route-specific card and sitemap entry. Hidden and unpublished work is filtered by the public selectors. Regenerate from a clean export after an unpublish. Check both HTML and data paths for 404. No other content file or crawler registration needs hand editing.

The six homepage fragments, selection queries and campaign parameters resolve to the same base document. Case-study return links keep the owner's existing project selection logic. Canonicals ignore the query. Error documents carry noindex and are excluded from the sitemap. Avoid a catch-all 200 rewrite. Generate modification dates only from reliable change history.

## Crawling and worldwide search

English metadata, absolute assets and reachable links are shared globally. A .in country code is a geographic signal for India. A global English audience is supported, without any guarantee of equal country visibility. No IP gating, locale redirection, geographic meta tags, duplicate country pages or speculative hreflang. If genuinely translated material is approved later, give each translation a distinct path and self-canonical, translate text and metadata, use correct language attributes, link the alternatives reciprocally and list each valid URL. Consider x-default only for a genuine fallback.

Public search and retrieval bots use the wildcard allowance, including access to styles, scripts and media. Specific opt-outs cover GPTBot, ClaudeBot and Google-Extended. Google-Extended also covers certain Gemini grounding uses. Googlebot remains allowed. Retrieval such as OAI-SearchBot is distinct from model development. These are voluntary crawl preferences, not license grants, exhaustive training controls or privacy protection. Protect preview deployments separately at the host. Avoid speculative llms.txt, hidden assistant prompts and fake citations. The same static copy serves readers, search and AI retrieval.

## Images and motion

The Kolkata riverfront image is a location photograph, never a portrait. The stack diagram and contact illustration remain local. Existing dimensions, aspect ratios, poster fallbacks and decorative treatment are preserved. Standard HTML and reachable static resources suffice for the small set of images. No additional image sitemap. The four share images represent the pages and the author without claiming a likeness. Check line lengths after changing headings. Verify each card at 1200 by 630 and review the local gallery. Avoid duplicate copies of the demos.

The two employer overviews explain the independent study links. The claim workflow shows amount-based routing, the e-commerce study shows a mentor lookup, and the shared Inventory clip distinguishes invalid price and valid zero stock. Retain existing playback controls, reduced motion, descriptive names and written examples. These demonstrations support narrative pages. No purpose-built watch page, verified upload dates or basis for video rich-result promises. MediaObject describes the real file. Use VideoObject only for an eligible future item with an accurate publication date, accessible thumbnail, description, measurements and supporting text. Review narration and captions whenever a video changes. Do not infer a date from file timestamps.

See [Next metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [Next static sitemaps](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap), [Next JSON-LD](https://nextjs.org/docs/app/guides/json-ld), [Google international guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), [Google profile requirements](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [video guidance](https://developers.google.com/search/docs/appearance/video), [AI features](https://developers.google.com/search/docs/appearance/ai-features) and [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).

## 5C external audit follow-up

The four social previews are static Next routes. Edit src/app/social/[card]/route.ts for their template. Keep the identity summary concise and check public identity URLs when editing contact.socials. Use npm run build followed by npm run test:seo. See [Semrush follow-up](SEMRUSH_REMEDIATION.md).
