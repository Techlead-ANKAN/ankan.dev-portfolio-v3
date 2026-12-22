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

## Add a social handle

Insert one object inside `contact.socials` and replace the example URL with your own. No icon import or extra button component is required. Reorder entries by moving the lines.

```ts
{ label: "Instagram", url: "https://www.instagram.com/YOUR_HANDLE/" },
```

## Add a skill

In `skills.ts`, append the name inside the relevant items list. For example, after learning Redis, the database group could read as follows.

```ts
{ title: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
```

Add a group by copying that row and changing the title and list. The SVG illustrates one workflow. Its artwork stays independent of the live skills list.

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
- Rebuild and test the direct route, its overview link and the return path before review. Leave the Wild By Nature detail unpublished until its evidence matches its narrative.

## Add a project, screenshot or link

Copy a project object and replace its slug, title, summary and stack. Use `links` for any number of HTTPS destinations. Add media to `public/media/` and use a path such as `/media/demo.mp4`. Keep the preview and detail on one video by omitting `study.media`. Add a separate detail video only when needed.

## Add a simple section

Add `{ id: "awards", label: "/Awards" }` to navigation and `{ id: "awards", title: "Awards", paragraphs: ["Your text"] }` to customSections in `site.ts`. Both use the same ID. A new interaction or a new layout still needs a component.

## Check before release

Run `node --test tools/content.test.mjs` on Node.js 24. Then run the app's type checks, browser tests and build. Review phone and desktop layouts after adding items. The included bios and projects are starter copy. Verify dates, project links, media and the public email before release. Keep private notes and secrets outside all public content, even hidden items. Text baked into an image or video requires updating that asset.
