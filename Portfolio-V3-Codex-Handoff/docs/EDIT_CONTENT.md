# Edit the portfolio in VS Code

Open **src/content**. One file controls each area. Save the change to preview it locally in the running app. A published static site needs a fresh build and deployment. The supplied modules are ready for local Codex to connect to the UI.

| To change | File under src/content | Edit |
| --- | --- | --- |
| Site title, metadata, menu order, button text, motion | `site.ts` | `site` |
| Name, role, intro, button, artwork and stack labels | `home.ts` | `home` |
| Bio, photo, location and education | `about.ts` | `about` |
| Companies, roles, dates, videos and experience details | `experience.ts` | `experiences` |
| Projects, technology tags, URLs, demos and full studies | `projects.ts` | `work` and `projects` |
| Skill groups, individual skills and flow illustration | `skills.ts` | `skills.groups` and `skills.flow` |
| Contact copy, email, handles, form labels and fields | `contact.ts` | `contact` |
| Colors, fonts, gutters and ruler height | `theme.css` | CSS variables |

## Edit the splash

`site.splashWord` holds the five letters between the drawn slash and dot. `site.motion.enabled` gates the intro. The approved masks, start offsets and pulse timing assume five letters. If the lettering or font changes, remeasure advances in AnkanSplash.tsx and check cold font loading, centering, mask clearance and the 1.65-second timeline. See [4D review](SPLASH_REVIEW.md).

## Edit Contact

Set `contact.email` to the verified public recipient. The email link opens that address alone. Blank or malformed values disable the email path. Change the cable path, intro, opener, return label, unavailable notice and social links in `contact.ts`. Keep field IDs name, email and message aligned with the provider. Edit labels, limits, missing-field text, privacy notice and feedback under `contact.form`. Keep subject and sender fixed for all visitors. Direct email edits do not change the Web3Forms dashboard recipient.

Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in ignored `.env.local` at the app root and in the host build environment. Use the public form identifier only. Restart development or rebuild the export after changes. See [setup and testing](MESSAGE_FORM_REVIEW.md).

## Add a social handle

Insert one object inside `contact.socials` and replace the example URL with your own. No icon import or extra button component is required. Reorder entries by moving the lines.

```ts
{ label: "Instagram", url: "https://www.instagram.com/YOUR_HANDLE/" },
```

## Add a skill

In `skills.ts`, edit each group's `items` in display order. Every published item renders. A group with just a unique title and items adds a plain list. Keep the two illustrated groups in backend then frontend order. The starter database and tool entries under `unpublished` are available for later use.

For a workflow row, use the same name in `signals` to set its role and time intervals in seconds. A third value of `"return"` reverses a pulse. Keep unrelated additions out of the demonstration. Edit the title, subtitle, controls, field, name, request and messages here. Keep the five stages in processing order. If changing the sequence or duration, update `src/components/sections/skillTimeline.ts`, the equivalent description and timing tests together. Never enter visitor data. See [Skills review](SKILLS_REVIEW.md).

## Add an experience

Paste a new object inside `experiences`. Replace the sample values and give each entry a unique, stable lowercase slug. Remove `hidden: true` when ready for publication.

```ts
{
  slug: "example-company",
  title: "Example Company",
  role: "Backend Developer",
  period: "Month Year – Present",
  summary: "Describe the work and a result you can verify.",
  hidden: true,
},
```

For an experience detail, copy the Cognizant structure and set `study.published` to false while editing. A visible entry requires explicit publication, nonblank title, role, summary, study title and intro, at least one complete section, and media with a source and description. A missing study or unpublished draft has no active link or exported page. Project preview inheritance is unchanged.

- The page uses `study.heading` when present. The media title uses `study.title`. The summary and optional `study.verification` provide context. A section's optional `caption` holds the short reference wording and takes precedence over `text`. Keep both versions consistent. `study.intro` is used in metadata.
- Use `study.media` for a dedicated video. Supply a same-stem WebP poster or an explicit poster URL. The optional `flow` describes the narrow claim-routing diagram. Its timing follows the supplied film in StudyMotion.tsx. Omit that field for unrelated studies. Changing the threshold or example also requires reviewing the amounts and timing embedded in the video.
- Wild By Nature uses `study.companyName` for the full name on the detail page and `entry.title` for the approved abbreviated overview. Use `study.cardLink: true` to link the copy and arrow together, leaving the preview as a separate button. Without that option only the arrow links to the study.
- In a study without a claim flow, supply `study.media.aspectRatio` (for example `"5 / 3"`) to reserve the film’s frame. An optional `study.media.caption` labels the example below the film. The Wild By Nature video demonstrates a sample mentor lookup. Keep its label distinct from the e-commerce implementation notes.
- Rebuild and test direct links, preview controls, keyboard navigation and the native return path after editing either employer.

## Add a project, screenshot or link

Edit `src/content/projects.ts`. Give each entry a unique lowercase hyphenated slug, title, summary and stack. Array order controls the list. Use `hidden: true` to hide an entry. Set `work.defaultSlug` to a visible slug. A matching `?project=` query takes precedence. Check direct entry with [Inventory API](http://localhost:3000/?project=inventory-api#projects).

Supply verified HTTPS destinations individually in `links` using the labels Source code, Live demo and Documentation. Blank and invalid values disappear. Both project screens read these links. Leave the Inventory URLs blank until verified.

The [Inventory study](http://localhost:3000/projects/inventory-api/) is public in the local export. Edit `study.title`, `intro` and `sections` in `projects.ts`. The category, desktop discipline and mobile example label live in `study.category`, `study.discipline` and `study.exampleLabel`. Confirm the actual implementation before adding an endpoint or new database claims.

For drafts set `study.published: false` explicitly. Omission preserves the existing opt-out convention for projects. Publishing requires a visible entry with nonblank title and summary, a study title and intro, at least one complete section and described media. Rebuild to regenerate the overview action and static route together.

For a preview, supply a local 3:2 MP4, a description of its meaning and a WebP poster with the same basename or a custom `poster` path. Omit `preview` for a text-only entry. Keep Inventory at `/media/Inventory-API-Flow.mp4` and omit `study.media` so the existing fallback reuses that file.

## Add a simple section

Add `{ id: "awards", label: "/Awards" }` to navigation and `{ id: "awards", title: "Awards", paragraphs: ["Your text"] }` to customSections in `site.ts`. Both use the same ID. A new interaction or a new layout still needs a component.

## Check before release

Run `node --test tools/content.test.mjs` on Node.js 24. Then run the app's type checks, browser tests and build. Review phone and desktop layouts after adding items. The included bios and projects are starter copy. Verify dates, project links, media and the public email before release. Keep private notes and secrets outside all public content, even hidden items. Text baked into an image or video requires updating that asset.
