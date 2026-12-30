# Static portfolio architecture

## Content flow

Use the [editing guide](EDIT_CONTENT.md) and `src/content/` as the source of truth. Public identity, narrative, navigation labels, contact destinations, experience, project data and media belong in typed configuration. Keep structural UI labels, accessibility behavior, presentation and interaction logic in the components. See the [content architecture reference](CONTENT_ARCHITECTURE.md) for the 5A editing and publication flow.

Render arrays with stable keys and flexible spacing. Derive section order and ruler links from the same `site.navigation` list. Resolve the six standard IDs through a component registry and additional IDs through `site.customSections`. Validate IDs and internal links before build. Use text and an arrow when an icon is missing. No fixed counts or company-specific conditions. Reuse `publicLinks` for project and social links.

| URL | Behavior |
| --- | --- |
| `/#home` | Hero CTA leads to Projects. |
| `/#about` | Location, story and education |
| `/#experience` | Render visible roles together. Experience owns section and document visibility. Each player owns independent playback. Use the same hasPublicStudy predicate for links and static parameters. Keep the approved inactive arrow decorative for drafts. |
| `/#projects` | Default to the configured project or first visible one. Restore `/?project=inventory-api#projects` on return. Read query state in the browser after hydration. |
| `/#skills` | Render every group and item from skills data independently of the illustrative flow SVG. |
| `/#contact` | Social and email links, plus the Web3Forms message composer |
| `/experience/[slug]/` | Static case study with an Experience marker and native return to /#experience |
| `/projects/[slug]/` | Static project study. In 3B only `/projects/inventory-api/` is public. |

## Developer Stack navigation

The [SCROLL-01 architecture](SCROLL_ARCHITECTURE.md) describes the index-only enhancement. Keep native section boxes as measurement and fragment targets. Only their compositions move across an adjacent boundary. The ruler reads their positions and interpolates the pin. A passive wheel observer can finish deliberate desktop gestures. Keyboard focus, long content, reduced motion, modal isolation and native history take precedence. Study and blog routes stay outside the stack.

## Application files and planned extensions

| Path | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Import theme, site metadata, fonts, skip link and shared ruler |
| `src/components/AnkanSplash.tsx`, `AnkanSplash.module.css` | Server-rendered decorative wordmark, CSS timeline and tab-session gate |
| `src/app/page.tsx` | Compose sections in configured order with real IDs |
| `src/app/projects/[slug]/page.tsx` | Use `staticStudyParams(projects)` from generateStaticParams and render the matching public study |
| `src/app/experience/[slug]/page.tsx` | Use the same export adapter with `experiences` |
| `src/components/sections/` | Home, About, Experience, SelectedWork, Skills, Contact and generic text section |
| `src/components/SectionRuler.tsx` | Marker, anchor links, accessible focus, browser history and index scroll measurements |
| `src/components/developerStack.ts`, `src/components/scrollAssist.ts`, `src/app/stack.css` | Temporary two-section paint, passive gesture completion and edge graphics |
| `src/components/PreviewPlayer.tsx` | Shared playback state, pause, poster, blocked autoplay, reduced motion and optional replay |
| `src/components/ProjectSelector.tsx` | Keyboard tabs, selected content, optional public links and text-only summaries |
| `src/components/usePageSearch.ts` | Stable server snapshot and browser query updates for the selector, section CTA and ruler |
| `src/components/ProjectPreview.tsx` | Expand the existing figure in place, isolate the background and restore keyboard focus |
| `src/components/PlaybackScope.tsx` | One visibility boundary for both overview players or the detail figure, including tab suspension |
| `src/components/StudyMotion.tsx` | Use PreviewPlayer and synchronize the optional narrow HTML diagram to the same video clock |
| `src/components/sections/Contact.tsx` | Public contact links, native disclosure, keyboard handling and validation and submission state |
| `src/components/sections/submitMessage.ts` | Typed Web3Forms POST, cancellation and response classification |
| `src/components/CaseStudy.tsx` | Render the published role, context, media and editable sections. Use studyMedia for the correct asset |
| `src/content/` | Supplied public data, types, selectors and CSS tokens |
| `tools/check-content.mjs` | Build-time audit of public configuration and media availability |
| `tools/finalize-export.mjs` | Remove the temporary not-found output produced for empty study collections |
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

These snippets illustrate data binding. Apply the approved layout and add the preview and study controls in the implementation. For Experience, generate only explicit, complete, visible studies through `studyParams` and `hasPublicStudy`. Resolve each slug with the same predicate before rendering. Render the overview from the server so unpublished narratives stay out of the client payload. The detail ruler retains four active anchors without discovering sections inside the article. The native return anchor targets a focusable reading position and works without script. Keep project detail media inherited from the preview unless a separate detail asset is provided. Unknown slugs should show a 404.

### Selected Work in 3A

`SelectedWork` sends only visible overview records and validated links across the client boundary. With scripting disabled, the static page lists every visible summary and stack. With scripting enabled, the visible query match takes priority over the configured default, then the first visible row. An empty list shows `work.empty`. Only an explicit selection writes history. Browser navigation reads the query again. Scrolling only updates the ruler.

The selected slug keys the preview. Changing it retires the old player. Expansion leaves the video mounted, with a modal focus cycle, Escape and scroll lock. Experience keeps its separate shared visibility boundary. See the [3A review](SELECTED_WORK_REVIEW.md) for measured results.

### Inventory API in 3B

`studyParams(projects)`, the route lookup and `projectOptions` share `hasPublicStudy`. A visible project with complete study content, effective media and no publication opt-out gets a study path. The overview receives the path without the study narrative. Experience requires explicit publication. Project routes use `dynamicParams = false` and static metadata. In 5A the route adapters use `staticStudyParams` to support empty collections with the installed Next.js static export. The npm postbuild step removes the reserved not-found output. Use `studyParams` for the public route inventory.

`ProjectStudy` and the Experience template share `StudyBack` and `StudyNotes`. The detail reuses `ProjectPreview`, `PlaybackScope`, `PreviewPlayer` and `studyMedia`. Each document owns its playback state. The detail controls sit outside the diagram. `ProjectLinks` filters destinations on both screens.

The ruler and the native return action use the route slug to restore `/?project=inventory-api#projects`. Hydrated links preserve unrelated search parameters. Static anchors still target the focusable section without script. See the [3B review](INVENTORY_API_REVIEW.md).

## Cinematic intro

The root layout emits one hidden, inert-to-pointers layer before the skip link. A small first-party inline script enables it before hydration only on eligible first visits. It marks `ankan-splash-v1-played` in sessionStorage immediately so early refreshes and study navigation do not restart it. Blocked storage or JavaScript leaves the page available. Suppress hydration warnings only on the layer whose hidden attribute the script owns. Never hide the server content or lock scrolling.

CSS runs the 1.65-second timeline independently of the application. Dismiss on interaction, history, page exit or motion preference change. CSS hides the layer at timeline end and an independent timer handles missing events or stalled animations. No new requests, dependencies or runtime video. Preserve the inline script when reviewing future hosting policies. A policy that blocks it will skip the intro. See [4D review](SPLASH_REVIEW.md).

## Contact behavior

In [4B](CONTACT_REVIEW.md), `contact.ts` supplies the copy, orange cable path, public recipient, profile URLs and typed field definitions. The existing registry exposes Contact on the homepage and in every study ruler. With Contact active on a phone, All sections exposes the original six destinations. Native anchors and the details disclosure work without hydration. Open focuses the first input. Escape or close restores the opener. Form values live only in the controls.

The direct email link contains only the approved address. The legacy draft utility has no role in submission. Native dialog semantics and a disabled button keep the static form inert. Hydration enables sending only when the public build value is present. Required fields retain native constraints and show inline errors. An explicit submit locks the draft until the single request settles. Never log or persist visitor input.

The browser sends an allowlisted HTTPS POST to Web3Forms for `Techlead-ANKAN.com_Contact_Form`. The dashboard determines the recipient. The form access key ships in the static bundle. Use no private credentials. Only HTTP success plus a literal success flag resets the draft. A 15-second abort and other uncertain outcomes leave retry to the visitor. The hidden botcheck blocks filled traps locally. See [4C configuration, checks and owner test](MESSAGE_FORM_REVIEW.md).

### Skills in 4A

The section registry supplies `#skills` to the existing ruler on the index and all study pages. The client section prerenders the complete list, final example and equivalent narrative. Its own PlaybackScope observes section and document visibility. Only this workflow consumes its elapsed time. The clock stops outside the viewport, in a hidden document or on pause. Reduced motion starts on the static result with optional playback.

`skillTimeline.ts` maps elapsed seconds to a request phase, typed name and UI state. The section combines these with the content signals. An inline SVG curve and its marker share the same cubic coordinates. Narrow layouts use vertical rails. No profile form, API, network write, extra font or video is required. See [Skills review](SKILLS_REVIEW.md).
