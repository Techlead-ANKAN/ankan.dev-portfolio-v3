# Milestone 5A · Modular content engineering review

The working portfolio retains the approved design and its original public content. Milestones 4C and 4D were owner-approved before this work. Individual inbox receipt and Reply-To checks remain unconfirmed.

[Maintenance guide](EDIT_CONTENT.md) · [Content architecture](CONTENT_ARCHITECTURE.md) · [Screenshot gallery](../artifacts/review/5a/index.html) · [Full regression log](../artifacts/review/5a/resume-verified.log)

## Architecture audit

The original TypeScript modules and selectors already supported most routine edits and generated routes from complete published entries. The audit focused on gaps encountered by an editor.

| Area | Before 5A | After 5A |
| --- | --- | --- |
| Public identity | Name, professional title, location and sender repeated | Shared identity drives Home, About, metadata and Contact. Public display values preserved. |
| Experience links | Optional link contract present without rendering | Valid configured destinations render in both overview and detail. |
| Additional text sections | Custom section data documented but unused by registry | Existing navigation registry resolves additional configured text sections. |
| Media and study integrity | Partial completeness and URL checks | Safe local media shapes, HTTPS filtering, slug validation and build-time diagnostics. |
| Empty study collections | Static export failed when Next received no parameters for a dynamic segment | Reserved not-found build parameter and automatic postbuild cleanup of generated fallback directory. |
| Routine maintenance | Initial editing notes | Module responsibilities, required and optional fields, examples, troubleshooting and publishing instructions. |

The selectors remain the common source of study publication and project selection. The application retains React, TypeScript and Next 16.5.3 with static output. The public form identifier is configured through the existing ignored environment file. There are no new dependencies.

## Content file responsibilities

| File | Purpose |
| --- | --- |
| `src/content/site.ts` | Shared public identity, navigation, metadata, custom sections, motion and splash configuration |
| `src/content/home.ts` | Hero copy, CTA and illustrated technology labels |
| `src/content/about.ts` | Biography, education, photo and alternative text |
| `src/content/experience.ts` | Employers, overview media, links and case studies |
| `src/content/projects.ts` | Selected Work, default selection, technologies, links and project studies |
| `src/content/skills.ts` | Groups, workflow example, labels and explanatory text |
| `src/content/contact.ts` | Public email, profiles, message form labels, limits, and feedback |
| `src/content/selectors.ts` | Visibility and publication rules, link and media filtering, selection and route parameters |
| `src/content/types.ts` | Data contracts |
| `src/content/theme.css` | Design and responsive tokens |

The approved 4D animation retains its wordmark, 1.65-second timeline and local session behavior. The illustrated four-layer Home graphic and Skills sequence have structural geometry and timing constraints documented in the guide. Changing these structures can require corresponding artwork or animation changes. The Cognizant narrow claim animation also follows a specific film.

## Practical modification tests

Fixtures ran in isolated temporary copies of the existing source and public files. Only content configuration changed within the copies. The fixture used a mock build identifier and blocked external browser requests. The shared dependencies were accessed through a junction. Turbopack rejected dependency resolution across that junction, so isolated fixture builds used Next's Webpack mode. The actual portfolio retained its ordinary Turbopack production build.

| Case | Verified outcome |
| --- | --- |
| A. New project and study | Expanded build generated the fixture project route and overview link. Six configured detail sections rendered and were reachable above the ruler after scrolling. |
| B. New employer and study | Expanded build generated the fixture employer route, rendered its optional link and separate detail media, and displayed six study sections. |
| C. Hide and restore | Hidden Inventory API disappeared from selection and returned HTTP 404 in the expanded build. After restoration its original route and query selection worked. |
| D. Default selection | Configured fixture default selected. Restored build with an invalid default chose the first visible entry. Explicit query selection took priority. |
| E. Media replacement | A different existing local MP4 and derived poster rendered for the new project. The employer used separate overview and detail videos. |
| F. Contact edits | Fixture email, added social destination and edited form label appeared. |
| G. Optional and invalid content | Text-only employer and unpublished study were handled. The unsafe link was omitted. Focused unit tests covered duplicate and malformed slugs, media paths, missing required fields, invalid section destinations and empty collections. |
| H. Reorder | Project and employer arrays, navigation order and the added Awards section rendered from configuration. |
| I. Long content | Extended titles and descriptions and six-section studies grew vertically across all fixture sizes. |

The empty fixture removed projects, experiences, skills groups, education and social handles, built successfully after the static export correction, and verified absence of public study HTML and the reserved fallback directories. The Projects empty message rendered. Two additional mixed builds removed one study collection at a time. With Experience empty, Inventory API returned HTTP 200. With Projects empty, Cognizant and Wild By Nature returned HTTP 200. Every unavailable route and both reserved HTML and data paths returned 404. A recursive static file inventory found zero reserved paths in each mixed output. [Mixed results](../artifacts/review/5a/mixed-results.json)

## Responsive and visual verification

At 100% zoom the expanded fixture produced 144 measured views over 16 CSS viewport sizes. All had zero document-level horizontal overflow. The checks covered 320×640, 390×844, Realme 393×877, 412×924, tablet 768×1024, 1024×768, 1280×720, 1366×768, 1440×700, laptop 1440×900, MSI 1536×730, 1920×1080, 2400×1440, monitor 2560×1440, 390×1180 and 390×1360. The fixture pages allowed normal scrolling for the expanded content.

Native Chromium 200% zoom was measured at effective CSS sizes 720×450, 768×365 and 320×640. Both study templates and both listing sections passed at each size. All 12 had zero horizontal overflow and the study checks revealed the final section above the ruler.

The normal export was compared against the saved 4D baseline using corresponding reduced-motion states across Home, About, Experience, Selected Work, Skills, Contact, the open message form and the three studies at 390×844, 1440×900 and 2560×1440. All 30 PNG pairs were independently decoded and matched pixel for pixel. The seven original editable content module exports were independently compared by value against commit 46999b6. Each matched. The final static file inventory confirmed the three approved study directories and zero fixture or reserved route paths.

[All 144 measurements](../artifacts/review/5a/fixture-measurements.json) · [12 native zoom measurements](../artifacts/review/5a/fixture-zoom.json) · [30 pixel comparisons](../artifacts/review/5a/after/log.json) · [Evidence recount](../artifacts/review/5a/confirmed-evidence.json)

## Verification results

| Check | Result |
| --- | --- |
| Reference integrity | 34/34 names and sizes matched |
| Content integrity audit | 0 errors, 0 warnings on approved configuration |
| Content tests | 23/23 passed, all 17 baseline and six additional |
| ESLint and TypeScript | Both passed |
| Production build and static export | 6/6 targets, including the three approved studies |
| Full browser regression | 276/276 passed on one worker in 3.8 minutes, no failures or skips |
| Responsive fixtures | 144/144 views |
| Native zoom fixtures | 12/12 views |
| Earlier-page visuals | 30/30 exact matches |
| Mixed collection exports | 2/2 builds, 14/14 HTTP status checks, zero reserved paths |
| Gallery verification | 135 images with valid dimensions |
| Git whitespace | Passed |

The interrupted first suite reached 90 cases. The resumed run initially failed to access Chromium inside the workspace sandbox. With the required execution access, a complete one-worker suite verified the original 276 tests, including the existing contact submission mocks, experience playback, splash, and study navigation. The full result is recorded in `resume-verified-results/.last-run.json`.

Commands used from the application root were:

```text
node tools/check-references.mjs "../Reference"
node --test tools/content.test.mjs
npm run check:content
npm run lint
npm run typecheck
npm run build
npm run test:e2e -- --workers=1
git diff --check
git status --short --untracked-files=all
```

## Review locally

The completed static export is available on [127.0.0.1:4173](http://127.0.0.1:4173/) at handover. Verified HTTP 200 for the homepage and all three approved studies and HTTP 404 for both reserved routes. If stopped, run `npm run preview` at the application root. The local preview process ID is recorded in `artifacts/review/5a/preview-pid.txt` so a later test run can stop that specific server and free port 4173. For source edits use `npm run dev` at [localhost:3000](http://localhost:3000/). The gallery contains expanded fixture, zoom and matching baseline/production captures. To edit content, follow the [maintenance guide](EDIT_CONTENT.md). The production domain is recorded for future use in the architecture guide. See [local route checks](../artifacts/review/5a/localhost.json).

## Files and recovery

- Configuration and content include `package.json`, `tsconfig.json`, and `src/content/{site,home,about,contact,skills,selectors}.ts`.
- The case-study route adapters are `src/app/experience/[slug]/page.tsx` and `src/app/projects/[slug]/page.tsx`.
- The UI changes are in `src/components/CaseStudy.tsx`, `CaseStudy.module.css`, `src/components/sections/Experience.tsx`, `Experience.module.css`, `index.ts`, and the new `CustomSection.tsx` and `CustomSection.module.css` in the sections folder.
- Tools include `tools/content.test.mjs`, `tools/check-content.mjs` and `tools/finalize-export.mjs`.
- Documentation includes `START_HERE.md`, `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md`, and `docs/{ACCEPTANCE,ARCHITECTURE,CONTENT_ARCHITECTURE,EDIT_CONTENT,MESSAGE_FORM_REVIEW,SPLASH_REVIEW,MODULAR_CONTENT_REVIEW}.md`.

The review artifacts are ignored and contain test-only content. The real source and export contain approved content. Temporary build directories were removed. There are no fixture routes in the normal static export.

Git working tree at handover contains 24 modified files and six new files. The index is empty of changes, and the whitespace check passed.

Physical devices, Firefox, Safari, screen-reader checks, actual inbox delivery and Reply-To remain unconfirmed. External URLs and media rights still require owner verification when content changes. Node 24 can emit a harmless module-type detection warning for TypeScript imports. Use the npm build command so the integrity and postbuild scripts run. The baseline regression tests track the approved owner content, so intentional future content edits may require updating the corresponding assertions.

Recommended commit after owner approval:

```text
feat(content): verify modular portfolio editing and static publication
```
