# Static portfolio architecture

## Content flow

Use the supplied [editing guide](EDIT_CONTENT.md) and `src/content/` as the source of truth. Every visible label, contact handle, skill, paragraph, education item, company, project, link, media reference and case study belongs in content. Keep presentation and interaction logic in the UI.

Render arrays with stable keys and flexible spacing. Derive section order and ruler links from the same `site.navigation` list. Resolve the six standard IDs through a component registry and additional IDs through `site.customSections`. Validate IDs and internal links before build. Use text and an arrow when an icon is missing. No fixed counts or company-specific conditions. Reuse `publicLinks` for project and social links.

| URL | Behavior |
| --- | --- |
| `/#home` | Hero CTA leads to Projects. |
| `/#about` | Location, story and education |
| `/#experience` | Render visible roles together. Experience owns section and document visibility. Each player owns independent playback. Use the same hasPublicStudy predicate for links and static parameters. Keep the approved inactive arrow decorative for drafts. |
| `/#projects` | Default to the configured project or first visible one. Restore `/?project=inventory-api#projects` on return. Read query state in the browser after hydration. |
| `/#skills` | Render every group and item from skills data independently of the illustrative flow SVG. |
| `/#contact` | Social and email links, plus the local message composer |
| `/experience/[slug]/` | Static case study with an Experience marker and native return to /#experience |
| `/projects/[slug]/` | Project case study and return link |

## Application files and planned extensions

| Path | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Import theme, site metadata, fonts, skip link and shared ruler |
| `src/app/page.tsx` | Compose sections in configured order with real IDs |
| `src/app/projects/[slug]/page.tsx` | Return `studyParams(projects)` from generateStaticParams and render the matching public study |
| `src/app/experience/[slug]/page.tsx` | Generate experience paths in the same way with `experiences` |
| `src/components/sections/` | Home, About, Experience, SelectedWork, Skills, Contact and generic text section |
| `src/components/SectionRuler.tsx` | Marker, anchor links, accessible focus and browser history |
| `src/components/PreviewPlayer.tsx` | Reusable per-clip state, user pause, poster, blocked autoplay and reduced motion. Expansion is planned for Inventory. |
| `src/components/PlaybackScope.tsx` | One visibility boundary for both overview players or the detail figure, including tab suspension |
| `src/components/StudyMotion.tsx` | Use PreviewPlayer and synchronize the optional narrow HTML diagram to the same video clock |
| `src/components/LinkList.tsx` | Render verified social and project links with wrapping |
| `src/components/CaseStudy.tsx` | Render the published role, context, media and editable sections. Use studyMedia for the correct asset |
| `src/components/MessageForm.tsx` | Render configured fields, local validation, draft handoff and copy fallback |
| `src/content/` | Supplied public data, types, selectors and CSS tokens |
| `public/media/` | Selected production assets only |
| `tests/e2e/` | Browser tests and responsive screenshot checks |

## Example wiring

From a component under `src/components/`, import the arrays and helpers. Reuse these patterns for all collections.

```tsx
import { contact } from "../content/contact"
import { skills } from "../content/skills"
import { experiences } from "../content/experience"
import { publicLinks, visible } from "../content/selectors"

export function SocialLinks() {
  return <ul>{publicLinks(contact.socials).map(({ url, label }) =>
    <li key={url}><a href={url}>{label} ↗</a></li>
  )}</ul>
}

export function SkillGroups() {
  return <>{skills.groups.map(group =>
    <section key={group.title}>
      <h3>{group.title}</h3>
      <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
  )}</>
}

export function ExperienceList() {
  return <>{visible(experiences).map(job =>
    <article key={job.slug}>
      <h3>{job.title}</h3>
      <p>{job.role}</p>
      {job.period && <p>{job.period}</p>}
      <p>{job.summary}</p>
    </article>
  )}</>
}
```

These snippets illustrate data binding. Apply the approved layout and add the preview and study controls in the implementation. For Experience, generate only explicit, complete, visible studies through `studyParams` and `hasPublicStudy`. Resolve each slug with the same predicate before rendering. Render the overview from the server so unpublished narratives stay out of the client payload. The detail ruler retains the three real anchors without discovering sections inside the article. The native return anchor targets a focusable reading position and works without script. Keep project detail media inherited from the preview unless a separate detail asset is provided. Unknown slugs should show a 404.

## Contact behavior

The owner has not supplied a public email address here. Leave it blank until verified. Keep socials and copy available when the address is empty. Never open an empty recipient or claim delivery.

After validating the form locally, build plain text from the configured labels and supplied values. Pass the configured address, subject and text to `draftURL`. Offer “Open email draft” when it returns a URL and “Copy message” as a fallback for long text or a missing email app. Preserve the visitor's text on errors. Do not log, persist or transmit the form contents to analytics. The visitor sends the email from their mail app.
