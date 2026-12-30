# Edit the portfolio in VS Code

Open `Portfolio-V3-Codex-Handoff` in VS Code. Open **src/content** in the Explorer and edit the corresponding TypeScript file. The production site is generated from these files. Every value in the exported site should be suitable for public viewing.

## First edit and local preview

1. Open a terminal in the application root (the folder containing package.json).
2. Use Node.js 24 and the existing npm dependencies. Run `npm run dev` and open [localhost:3000](http://localhost:3000/). Save the content file to see changes.
3. Edit the strings between quotation marks, keeping commas and brackets in place. Use VS Code's Problems panel for TypeScript errors. Use unique slugs such as `new-project` without spaces or uppercase letters. Keep slugs stable after publication because they form public URLs.
4. Run `npm run check:content`, `npm run typecheck` and `npm run build`. The build includes the integrity audit and generates fresh static pages in `out/`.
5. Run `npm run preview` and open [the static export](http://127.0.0.1:4173/). Inspect the changed section at phone, laptop and monitor widths, including long-page scrolling, keyboard focus and media controls. Stop that preview before running Playwright.
6. If you change the approved content, update expectations in the related acceptance tests to the new confirmed values. The milestone regression tests deliberately check the approved real portfolio's headings, routes, motion and geometry.

| To change | File under src/content | Edit |
| --- | --- | --- |
| Shared public name, profession, location, metadata, navigation, motion | `site.ts` | `identity`, `site` |
| Name, role, intro, button, artwork and stack labels | `home.ts` | `home` |
| Bio, photo, location and education | `about.ts` | `about` |
| Companies, roles, dates, videos and experience details | `experience.ts` | `experiences` |
| Projects, technology tags, URLs, demos and full studies | `projects.ts` | `work` and `projects` |
| Skill groups, individual skills and flow illustration | `skills.ts` | `skills.groups` and `skills.flow` |
| Contact copy, email, handles, form labels and fields | `contact.ts` | `contact` |
| Colors, fonts, gutters and ruler height | `theme.css` | CSS variables |
| Publication, link filtering, media, selection helpers | `selectors.ts` | Typed rules shared by overview and routes |
| Required and optional data contracts | `types.ts` | `Entry`, `Experience`, `Project`, `Study`, `Media`, `Link`, `ClaimFlow` |

All paths in the table are relative to `src/content/`. The types and selectors describe how data is interpreted. Routine edits take place in the other eight files.

## Publish an engineering note

1. Save the approved LinkedIn file under `src/content/blog/media/`. Create this folder if necessary. Do not change the references or put drafts in public. Use simple case-exact filenames with letters, digits, hyphens or underscores. Nested directories work. Commit only approved source assets when you decide to publish.
2. In `src/content/blog/posts.ts`, import `fullName` from `../site.ts` and add one record to the typed array. For example, to prepare the supplied deletion story for review, copy its approved source into the folder above and adapt this draft. Replace the sample paragraph with the complete approved text.

```ts
{
  status: "draft",
  slug: "two-requests-one-deletion",
  title: "Two requests, one deletion",
  excerpt: "The first DELETE returns 204. The retry returns 404. Did anything go wrong?",
  author: fullName,
  category: "FastAPI",
  tags: ["HTTP"],
  sections: [{
    id: "retry",
    heading: "The retry",
    blocks: [{ type: "paragraph", text: "The task stays deleted after the retry." }]
  }],
  media: {
    type: "image",
    src: "deletion.png",
    alt: "The first request deletes task 42 and returns 204. A retry finds no row and returns 404."
  }
}
```

3. Use a stable lowercase kebab-case slug and unique section IDs. The first tag appears beside the category. The filter names come from eligible posts. The section menu appears with two or more body sections. Paragraphs and quotes take text, lists take an items array, and code takes language and text. Use `takeaway` for an optional closing statement. Only add `linkedinUrl` after checking the actual HTTPS LinkedIn post. That link never replaces the canonical URL.
4. For an ordered gallery, set media to `{ type: "gallery", images: [{ src, alt }, { src, alt }] }` with at least two distinct images in reading order. For PDF use `{ type: "pdf", src, title, summary }`. Supply an equivalent HTML text summary. The build counts and renders pages in order. An optional `preview: { src, alt }` replaces the first render. The index uses page one. Multi-page articles automatically show previous and next arrows in the preview and expanded view. Keep the original PDF for opening and downloading. No additional artwork or manual page list is required.
5. Run `npm run blog:review -- --drafts` and open http://127.0.0.1:4213/blog/ for your own entries, including unpublished work. The separate reference preview uses `npm run blog:review` on 4211 and `npm run blog:review -- --gallery` on 4212. These commands need the sibling media only for the reference examples. They use fresh local temporary builds. Stop the server with Ctrl+C. Never publish a review folder.
6. Once approved, set status to `published` and enter the verified `publishedAt` in ISO format with a time and explicit offset or Z. Use `updatedAt` only for a later genuine edit. Rebuild after any scheduled time. Eligible articles sort newest first, then by slug. Reading time rounds up at 180 words per minute including headings, blocks, takeaway and PDF summary, plus 20 seconds per poster or slide.
7. Run `npm run build`, `npm run test:seo` and `npm run preview`. Inspect the clean article URL and reload it. Check the text, poster detail, keyboard flow, social preview, sitemap and links. Restart `npm run dev` after editing entries or source media. The npm hooks regenerate the manifest and responsive assets. Keep `.blog-cache` and `public/blog-media` reserved for generated output. Use the npm scripts so the preparation and empty-route cleanup both run.

See [local blog verification](BLOG_REVIEW.md) for evidence and remaining release checks.

## Site identity and Home

In `src/content/site.ts` edit the shared identity. These are the current approved values.

```ts
export const identity = {
  nameLines: ["Ankan", "Maity"],
  profession: "Python Backend Developer",
  location: "Kolkata, India",
}
```

The Home name adds the accent punctuation to the last line. The identity also supplies the page title, About location, Contact eyebrow and form sender. Keep name lines short enough for the approved two-column hero. In `site`, edit the page description, language, navigation labels and order, common control text and motion preferences. Keep all six standard navigation IDs. Move entire navigation objects to reorder them. A custom section needs its own ID and an accompanying navigation object. Home must have a unique H1 and its fragment must remain available.

In `src/content/home.ts`, edit `intro`, `action.label`, `action.href`, `artwork.src`, `artwork.alt` and the four ordered `layers` labels. Name and professional title default to the shared identity. A CTA can point to a configured section such as `/#contact` or a verified HTTPS address. The four plates and four leaders belong to an 800×820 artwork coordinate system. Replace the asset with one of the same geometry, keep short labels, and adjust SoftwareStack.tsx and its CSS if the plate geometry or number changes.

## About

In `src/content/about.ts`, edit the eyebrow, heading, paragraphs and education array. The location defaults to the identity. Each education entry requires an award and school, for example `{ award: "B.Tech in CSE", school: "Heritage Institute of Technology" }`. The paragraphs and education arrays can be reordered, extended or emptied. The photo has a local `src`, descriptive `alt`, `available` flag and placeholder label. Set available to false for a missing photo. Use a real, licensed photo and preview its crop at 390×844 and 2560×1440. The frame follows the established landscape and portrait crops. Additional unrelated data categories or a new image layout require a component change.

## Images, videos and links

Place the optimized production file in `public/media/` and use its case-sensitive URL in content. For example, `public/media/example.mp4` maps to `/media/example.mp4`. Use MP4 clips with a meaningful description. The player uses a matching `example.webp` poster by default or an explicit poster URL. Omit optional preview media entirely for a text-only project or employer. A published study requires usable media, either its own or its inherited preview. Use the approved frame ratios, 25:9 for Experience previews and 3:2 for Projects. Detail experience media supports an optional ratio such as `"5 / 3"` and caption. Changes to baked-in text, captions or animated data require editing the originating asset too.

Each optional link needs a label and an HTTPS URL. Blank values and unsafe URLs are omitted. Use direct verified destinations without embedded login credentials. The build audit detects unsafe media paths and missing local files without contacting external services. The contact recipient is a plain email address. Link validation checks shape, so verify ownership and actual reachability yourself.

## Publishing rules and common diagnostics

- Move list objects to reorder. Set `hidden: true` to hide the complete employer or project and its study. Remove the flag or set false to restore it.
- Set `study.published: false` to hide only a study. Experience requires explicit true. Projects retain the existing convention that a complete study without an explicit flag is public, so use an explicit flag for new studies.
- Blank required visible fields, duplicate IDs or slugs, missing local asset files, and unknown destination fragments produce build errors. Incomplete studies have no generated route. The audit reports attempted incomplete publication and invalid link/default selection as warnings.
- Unknown or hidden project selections fall back to the visible configured default, then the first visible entry. An empty collection has no selected item. Empty arrays are legal. Retain the six built-in sections in navigation.
- When replacing media, confirm the matching poster exists. A wrong filename can pass on some case-insensitive file systems, so match the actual capitalization.
- Do not place credentials, private notes or confidential work in content modules, including hidden records. The app has a public static export. The Web3Forms public access identifier belongs in the ignored environment file.

## Edit the splash

`site.splashWord` holds the five letters between the drawn slash and dot. `site.motion.enabled` gates the intro. The approved masks, start offsets and pulse timing assume five letters. If the lettering or font changes, remeasure advances in AnkanSplash.tsx and check cold font loading, centering, mask clearance and the 1.65-second timeline. See [4D review](SPLASH_REVIEW.md).

## Edit Contact

Set `contact.email` to the verified public recipient. The email link opens that address alone. Blank or malformed values disable the email path. Change the cable path, intro, opener, return label, unavailable notice and social links in `contact.ts`. Keep field IDs name, email and message aligned with the provider. Edit labels, limits, missing-field text, privacy notice and feedback under `contact.form`. Keep subject and sender fixed for all visitors. Direct email edits do not change the Web3Forms dashboard recipient.

For example, edit the existing name control's `label: "Your name"` or the button's `action: "Send message"`. The three provider fields require unique IDs, appropriate kinds and positive length limits. Keep all three required and retain their autocomplete values for keyboard and mobile usability. The feedback object provides pending, success, rejected, limited, offline, uncertain and timeout copy. Preserve their meaning. The success copy describes provider acceptance, and uncertain or timeout copy warns about possible duplicate submissions. Additional provider fields would require changes to validation, submission logic and tests.

Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in ignored `.env.local` at the app root and in the host build environment. Use the public form identifier only. Restart development or rebuild the export after changes. See [setup and testing](MESSAGE_FORM_REVIEW.md).

## Add a social handle

Insert one object inside `contact.socials` and replace the example URL with your own. No icon import or extra button component is required. Reorder entries by moving the lines.

```ts
{ label: "Instagram", url: "https://www.instagram.com/YOUR_HANDLE/" },
```

## Add a skill

In `skills.ts`, edit each group's `items` in display order. Every published item renders. A group with just a unique title and items adds a plain list. Keep the two illustrated groups in backend then frontend order. The starter database and tool entries under `unpublished` are available for later use.

For an additional plain group, insert `{ title: "Tools", items: ["Git", "VS Code"] }` into `skills.groups`. Only add technologies that accurately describe your experience. Remove a group from that array, or move it into `unpublished`, to hide it. Keep the five-stage workflow and its illustrated technology roles aligned with the actual example.

For a workflow row, use the same name in `signals` to set its role and time intervals in seconds. A third value of `"return"` reverses a pulse. Keep unrelated additions out of the demonstration. Edit the title, subtitle, controls, field, name, request and messages here. Keep the five stages in processing order. If changing the sequence or duration, update `src/components/sections/skillTimeline.ts`, the equivalent description and timing tests together. Never enter visitor data. See [Skills review](SKILLS_REVIEW.md).

## Add an experience

In `src/content/experience.ts`, edit `experienceHeading` and the `experiences` array. Every employer requires a unique slug, title, role and summary. Period, preview, links, visibility and study are optional. Paste a new object inside `experiences`, between other objects. Replace sample values with factual information and add the actual media and poster files first. The following complete example starts as an unpublished editorial draft through its visibility settings.

```ts
{
  slug: "example-company",
  title: "Example Company",
  role: "Backend Developer",
  period: "Month Year – Present",
  summary: "Describe the work and a result you can verify.",
  hidden: true,
  preview: {
    src: "/media/example-overview.mp4",
    description: "Describe what this overview demonstrates.",
  },
  links: [
    { label: "Organization", url: "" },
  ],
  study: {
    published: false,
    cardLink: true,
    heading: "Example workflow",
    title: "Example workflow demonstration",
    intro: "Explain the work and its context.",
    media: {
      src: "/media/example-detail.mp4",
      description: "Describe the workflow and its result.",
      aspectRatio: "5 / 3",
      caption: "Example workflow",
    },
    sections: [
      { title: "Problem", text: "Describe the actual problem." },
      { title: "Implementation", text: "Explain the verified implementation." },
      { title: "Outcome", text: "Describe the verified result." },
    ],
  },
},
```

For an experience detail, copy the Cognizant structure and set `study.published` to false while editing. A visible entry requires explicit publication, nonblank title, role, summary, study title and intro, at least one complete section, and media with a source and description. A missing study or unpublished draft has no active link or exported page. Project preview inheritance is unchanged.

- The page uses `study.heading` when present. The media title uses `study.title`. The summary and optional `study.verification` provide context. A section's optional `caption` holds the short reference wording and takes precedence over `text`. Keep both versions consistent. `study.intro` is used in metadata.
- Use `study.media` for a dedicated video. Supply a same-stem WebP poster or an explicit poster URL. The optional `flow` describes the narrow claim-routing diagram. Its timing follows the supplied film in StudyMotion.tsx. Omit that field for unrelated studies. Changing the threshold or example also requires reviewing the amounts and timing embedded in the video.
- Wild By Nature uses `study.companyName` for the full name on the detail page and `entry.title` for the approved abbreviated overview. Use `study.cardLink: true` to link the copy and arrow together, leaving the preview as a separate button. Without that option only the arrow links to the study.
- In a study without a claim flow, supply `study.media.aspectRatio` (for example `"5 / 3"`) to reserve the film’s frame. An optional `study.media.caption` labels the example below the film. The Wild By Nature video demonstrates a sample mentor lookup. Keep its label distinct from the e-commerce implementation notes.
- Rebuild and test direct links, preview controls, keyboard navigation and the native return path after editing either employer.
- Fill verified optional employer links in `links`. They appear in both the overview and the detail when the destination passes HTTPS filtering. Keep the actual media and its poster in public/media. Set `hidden: false` and `study.published: true` after replacing every sample. Run the build and open `/experience/example-company/` with your actual slug.

## Add a project, screenshot or link

Edit `src/content/projects.ts`. Give each entry a unique lowercase hyphenated slug, title, summary and stack. Array order controls the list. Use `hidden: true` to hide an entry. Set `work.defaultSlug` to a visible slug. A matching `?project=` query takes precedence. Check direct entry with [Inventory API](http://localhost:3000/?project=inventory-api#projects).

Edit `work.eyebrow`, title, intro and empty-state copy to change the section's introduction. To create a project with a complete study, paste this object into the `projects` array, replace the example information and supply the matching media files. The stack array is required and may contain any number of real technologies.

```ts
{
  slug: "example-api",
  title: "Example API",
  summary: "Describe a verified project.",
  stack: ["Python", "FastAPI"],
  hidden: true,
  preview: {
    src: "/media/example-api.mp4",
    description: "Describe the example request and response.",
    poster: "/media/example-api.webp",
  },
  links: [
    { label: "Source code", url: "" },
    { label: "Live demo", url: "" },
    { label: "Documentation", url: "" },
  ],
  study: {
    published: false,
    title: "Example API.",
    category: "Selected work / Python",
    discipline: "Backend development",
    intro: "Describe the verified engineering context.",
    exampleLabel: "API request",
    sections: [
      { title: "Challenge", text: "Describe the real challenge." },
      { title: "Decision", text: "Explain the actual technical decision." },
      { title: "Result", text: "State the verified outcome." },
    ],
  },
},
```

Set `hidden: false` and `study.published: true` after filling real details and media. Rebuild and verify `/?project=example-api#projects`, the detail route `/projects/example-api/`, its metadata, and Back to Projects. Set `work.defaultSlug = "example-api"` to make this the default. Add or remove complete section objects to change the case study. Titles and copy can wrap and the detail page grows vertically. Add `study.media` if the full study needs a separate video.

Supply verified HTTPS destinations individually in `links` using the labels Source code, Live demo and Documentation. Blank and invalid values disappear. Both project screens read these links. Leave the Inventory URLs blank until verified.

The [Inventory study](http://localhost:3000/projects/inventory-api/) is public in the local export. Edit `study.title`, `intro` and `sections` in `projects.ts`. The category, desktop discipline and mobile example label live in `study.category`, `study.discipline` and `study.exampleLabel`. Confirm the actual implementation before adding an endpoint or new database claims.

For drafts set `study.published: false` explicitly. Omission preserves the existing opt-out convention for projects. Publishing requires a visible entry with nonblank title and summary, a study title and intro, at least one complete section and described media. Rebuild to regenerate the overview action and static route together.

For a preview, supply a local 3:2 MP4, a description of its meaning and a WebP poster with the same basename or a custom `poster` path. Omit `preview` for a text-only entry. Keep Inventory at `/media/Inventory-API-Flow.mp4` and omit `study.media` so the existing fallback reuses that file.

## Add a simple section

Add `{ id: "awards", label: "/Awards" }` to navigation and `{ id: "awards", title: "Awards", paragraphs: ["Your text"] }` to customSections in `site.ts`. Both use the same ID. A new interaction or a new layout still needs a component.

## When a collection has no published studies

You may hide every employer or project or set every study to unpublished. Use `npm run build` to generate the static export. Next.js requires a parameter for each dynamic segment, so the build temporarily renders a reserved not-found parameter for a collection with no public studies. The automatic postbuild step removes its output directory. This gives a normal 404 when a visitor requests an unpublished or reserved URL. The public study list excludes the reserved parameter, and other published collections keep their routes. Always preview or deploy the completed `out/` directory after the npm build finishes.

## Theme, selectors and types

`src/content/theme.css` defines the palette, fonts, spacing, navigation ruler and dynamic viewport measurements. Change tokens individually and check contrast, focus, mobile spacing and media proportions at the reference sizes. The splash keeps its own approved palette and duration.

`src/content/selectors.ts` filters visible records, safe URLs and media, resolves a project selection and generates published study parameters. `src/content/types.ts` describes what each data object accepts. A new field that needs presentation or a new animation sequence requires coordinated changes to the types, consumers and tests. The integrity CLI is in `tools/check-content.mjs`.



## Check before release

Run `npm run check:content`, `node --test tools/content.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run test:e2e -- --workers=1` on Node.js 24. Review phone and desktop layouts after adding items. The baseline regression tests encode the currently approved portfolio, so intentional content edits can require updates to those expectations. Verify dates, project links, media and the public email before release. Keep private notes and secrets outside all public content, including hidden items. Text baked into an image or video requires updating that asset.

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| A build reports a repeated slug | Give every entry in that collection its own stable lowercase hyphenated ID, including hidden drafts. |
| A case study link is missing | Confirm the entry is visible, the publication flag allows it, all required study text and sections exist, and effective media has a usable source and description. |
| A photo or clip is absent | Match the public file's name and capitalization, supply the poster, and check the configured local path. |
| A project is selected unexpectedly | A matching project query takes precedence over the configured default. If the default is unavailable, the first visible project is selected. |
| A new link is absent | Use a nonblank label and a complete HTTPS URL. Leave a blank URL when the destination is unavailable. |
| The form is unavailable | Check the separate Web3Forms build configuration in `.env.local` and restart or rebuild. The public email fallback is independent. |
| The splash is absent after refresh | Open an independent new tab with normal motion enabled. The intro plays once per eligible tab session. |
| A long heading wraps to multiple lines | Inspect the full page at phone, laptop and monitor sizes. Use normal page scrolling and verify the last control clears the ruler. |

## Publishing for search

Edit entries in the content collection. Keep each slug permanent and the title, summary, study title, introduction and media description specific to the work. The same publication selector powers metadata, route discovery, the sitemap and social assets. Experiences require explicit publication. Hidden entries and unpublished studies lose their detail URLs at the next clean build. Update public profiles in contact.socials only after verifying ownership. Use the [SEO architecture](SEO_ARCHITECTURE.md) for changes to the canonical origin or route families.

Run `npm run build` then `npm run test:seo`. Open out/sitemap.xml and inspect the relevant out/social PNG at full size. Check the generated title, description, article heading and its overview link with JavaScript disabled. Reject duplicated snippets, broken links, false affiliations and unfinished public copy. Preserve 404 for retired paths unless an equivalent permanent replacement exists.

## 5C external audit follow-up

The four social previews are static Next routes. Edit src/app/social/[card]/route.ts for their template. Keep the identity summary concise and check public identity URLs when editing contact.socials. Use npm run build followed by npm run test:seo. See [Semrush follow-up](SEMRUSH_REMEDIATION.md).
