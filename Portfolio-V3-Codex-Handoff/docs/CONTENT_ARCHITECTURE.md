# Content architecture reference

The existing static Next.js application reads TypeScript data directly. Content editors work in `src/content/` and place licensed, optimized media under `public/media/`. The shared public identity is declared once in `site.ts`. Application logic, layout and animation remain in the existing components.

```mermaid
flowchart TD
    C["src/content/*.ts"] --> A["tools/check-content.mjs"]
    M["public/media"] --> A
    A --> B["Next.js static build"]
    C --> S["selectors.ts"]
    C --> R["Section registry and components"]
    S --> R
    S --> G["Study route generators and lookup"]
    G --> B
    R --> B
    B --> F["tools/finalize-export.mjs"]
    F --> O["out/ static HTML, JS, CSS and media"]
    T["theme.css"] --> R
    E[".env.local public Web3Forms identifier"] --> B
```

## File responsibilities

| File under src/content | Configuration or contract | Main consumers |
| --- | --- | --- |
| `site.ts` | Identity, navigation order, custom text sections, site metadata, motion and splash word | Root layout, Home, About, Contact, section registry, ruler |
| `home.ts` | Intro, display name, CTA, stack illustration and labels | Home, SoftwareStack |
| `about.ts` | Biography, location, education, photo and alternative text | About |
| `experience.ts` | Employer records, period, role, previews, links and studies | Experience, CaseStudy, experience route |
| `projects.ts` | Work heading, visible project records, technologies, default, links and studies | SelectedWork, ProjectSelector, ProjectStudy, project route |
| `skills.ts` | Groups, technology labels, example description and workflow inputs | Skills, skillTimeline |
| `contact.ts` | Public email, profiles, form labels, field limits, feedback and sender | Contact, submitMessage |
| `selectors.ts` | Visibility, slug validation, public link filtering, safe media, study eligibility and selection | Overview components, static route generators, integrity checks |
| `types.ts` | Shared entry, media, study, link and claim-flow contracts | Experience and project modules and components |
| `theme.css` | Visual tokens and responsive dimensions | Root styles and component CSS |

## From a record to a published page

1. A record has a unique slug and the required title, summary and role or stack. The optional `hidden` flag controls overview visibility. A study must contain complete required text, sections and effective described media. Experience requires `published: true`. Projects use their existing opt-out convention.
2. `visible` preserves the configured order, validates slugs and filters hidden records. `hasPublicStudy` controls detail eligibility. `publicLinks` omits unsafe or blank destinations. `projectOptions` carries the public overview and optional valid detail path to the selector.
3. `studyParams` supplies the allowed public slugs. The Next.js route adapters call `staticStudyParams`, and the page lookup checks the same eligibility predicate before rendering. Every generated detail gets its existing content-derived title and description. Unknown, hidden and unpublished detail paths return a 404.
4. With an empty study collection, the installed Next version requires a build parameter. The adapter uses the reserved invalid slug `__no-published-studies__`, which reaches `notFound()`. The npm postbuild tool removes only the generated directory for an empty collection, leaving the ordinary static 404 behavior. Other public studies remain available.

## Content integrity

`npm run check:content` reports invalid or missing content fields, duplicate IDs and slugs, unknown section destinations, unsafe media shapes and missing local assets. The build uses the same audit automatically. Optional missing or invalid links, unavailable project defaults and incomplete publication requests have documented fallbacks. TypeScript checks the shape of records. Integrity tests exercise both valid and invalid configurations.

The four Home stack leader positions and the timed Skills and claim diagrams are deliberate visual contracts. Changing a workflow sequence, the number of illustrated stack layers, or media with embedded content can require component or asset work. Routine list additions and text edits use existing rendering.

## Future SEO



For copy-ready examples and the preview workflow, see [the editing guide](EDIT_CONTENT.md).

## Publishing for search

Edit entries in the content collection. Keep each slug permanent and the title, summary, study title, introduction and media description specific to the work. The same publication selector powers metadata, route discovery, the sitemap and social assets. Experiences require explicit publication. Hidden entries and unpublished studies lose their detail URLs at the next clean build. Update public profiles in contact.socials only after verifying ownership. Use the [SEO architecture](SEO_ARCHITECTURE.md) for changes to the canonical origin or route families.

Run `npm run build` then `npm run test:seo`. Open out/sitemap.xml and inspect the relevant out/social PNG at full size. Check the generated title, description, article heading and its overview link with JavaScript disabled. Reject duplicated snippets, broken links, false affiliations and unfinished public copy. Preserve 404 for retired paths unless an equivalent permanent replacement exists.

## 5C external audit follow-up

The four social previews are static Next routes. Edit src/app/social/[card]/route.ts for their template. Keep the identity summary concise and check public identity URLs when editing contact.socials. Use npm run build followed by npm run test:seo. See [Semrush follow-up](SEMRUSH_REMEDIATION.md).
