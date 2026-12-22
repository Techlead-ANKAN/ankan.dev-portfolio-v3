# Contact · 4B engineering review

Ankan approved 4A. Work began on clean master at `8da373f`. The approved 4B scope is Contact and its local form UI. Delivery requires separate 4C authorization. Owner visual approval remains pending.

[Open Contact](http://localhost:3000/#contact) · [Local gallery](../artifacts/review/4b/index.html) · [Viewport data](../artifacts/review/4b/final/log.json) · [Zoom data](../artifacts/review/4b/zoom/log.json) · [Route checks](../artifacts/review/4b/localhost.json)

## Manual review

Choose Write a message. The cable gives way to the desktop panel or the phone form. Escape, the desktop close icon or Back to Contact returns focus to the opener. Reopening preserves in-page edits. Email me opens a direct link to the owner-confirmed mr.ankanmaity@gmail.com without attaching any field values. The existing LinkedIn and GitHub destinations pass the HTTPS selector. Their live account ownership and email deliverability were not tested.

The form uses semantic required controls for Your name, Email address and Message with visible labels, required indicators and autocomplete for name and email. Send message is disabled. A notice explains that sending is currently unavailable. The desktop retains the Email me link on the left. The phone message view includes Email me instead. The native disclosure and links work without JavaScript. The form uses dialog semantics with no transport endpoint and cancels submission when hydrated. Only the idle state renders. No Web3Forms request, delivery simulation, local persistence or credential was added.

| View | Contact | Message |
| --- | --- | --- |
| 390×844 | [Mobile](../artifacts/review/4b/final/contact-390x844.png) | [Form](../artifacts/review/4b/final/form-390x844.png) |
| 1440×900 | [Laptop](../artifacts/review/4b/final/contact-1440x900.png) | [Form](../artifacts/review/4b/final/form-1440x900.png) |
| 2560×1440 | [Monitor](../artifacts/review/4b/final/contact-2560x1440.png) | [Form](../artifacts/review/4b/final/form-2560x1440.png) |
| 320×640 | [Full scroll](../artifacts/review/4b/final/contact-320x640-full.png) | [Full scroll](../artifacts/review/4b/final/form-320x640-full.png) |

## Source mapping and calibration

The four supplied PNGs under `../Reference/Contact Page/` are read-only. The desktop designs are `Contact-Desktop-v2.png` and `Message-Form-Desktop.png`, both 2400×1440. The mobile files are `Contact-Mobile.png` and `Message-Form-Mobile.png`, both 1170×2532, or 390×844 at 3×. There was no separate laptop design. The 1440×900 composition interpolates the desktop proportions, with individually bounded type, media, form sizing and spacing.

No standalone cable was present. The production WebP packages only the orange cable and its shadow from the approved desktop artwork, x=1248, y=144, 1008×1042. The 526,048-byte lossless file matches the export byte for byte. Every label, link, control, divider and ruler is live. No reference page ships in the export. The cable reserves its aspect ratio and loads near the viewport. Static markup includes a no-script fallback.

The initial export revealed a misplaced divider and an availability notice that overlapped the name field on desktop. Independent grid cells resolved both. The 2400px version has a 1003px panel and 82px inputs, close to the measured 1004px and 82px in the desktop design. At 390px the 342px panel, 53px inputs and 144px message area match the mobile layout. The shared ruler keeps the existing site height. On phones the active Contact view uses the reference's compact /Contact and All sections control. The control exposes the original six links. With scripting disabled all six anchors remain accessible and the existing marker stays on Home.

## Measurements

Chromium 161.0.8219.4 at 100% and DPR 1. The table uses rounded CSS pixels. Paired columns give Contact then form. Full height includes the ruler. Clearance is measured above the ruler after scrolling. Only the 320px phone and 768px tablet needed natural scrolling in the standard matrix. Full captures join successive visible regions above one final ruler. All 32 views showed /Contact with zero horizontal overflow and zero page errors.

| Viewport | Title | Cable | Name field | Textarea height | Full heights | Clearances |
| --- | ---: | --- | --- | ---: | --- | --- |
| 320×640 | 60 | 158×164 | 272×52 | 128 | 703 / 796 | 17 / 42 |
| 390×844 | 75.3 | 199×205 | 342×53 | 144 | 844 / 844 | 34 / 43 |
| 390×1180 | 75.3 | 199×205 | 342×53 | 192 | 1180 / 1180 | 189 / 160 |
| 390×1360 | 75.3 | 199×205 | 342×53 | 192 | 1360 / 1360 | 276 / 250 |
| 393×877 | 75.9 | 200×207 | 345×53 | 149 | 877 / 877 | 47 / 53 |
| 412×924 | 79.5 | 210×217 | 362×56 | 157 | 924 / 924 | 54 / 61 |
| 768×1024 | 120 | 288×298 | 564×65 | 174 | 1044 / 1024 | 16 / 62 |
| 1024×768 | 93.5 | 430×444 | 430×44 | 96 | 768 / 768 | 97 / 118 |
| 1280×720 | 109.5 | 503×520 | 503×44 | 106 | 720 / 720 | 32 / 79 |
| 1366×768 | 117.5 | 540×558 | 540×44 | 113 | 768 / 768 | 34 / 90 |
| 1440×700 | 104.6 | 481×497 | 481×44 | 101 | 700 / 700 | 30 / 71 |
| 1440×900 | 131.2 | 603×623 | 603×49 | 126 | 900 / 900 | 53 / 116 |
| 1536×730 | 108.7 | 499×516 | 499×44 | 105 | 730 / 730 | 31 / 78 |
| 1920×1080 | 162.8 | 748×774 | 748×61 | 157 | 1080 / 1080 | 47 / 125 |
| 2400×1440 | 218.3 | 1003×1037 | 1003×82 | 210 | 1440 / 1440 | 70 / 175 |
| 2560×1440 | 218.9 | 1006×1040 | 1006×82 | 211 | 1440 / 1440 | 63 / 169 |

For native 200% zoom, local Chromium 159 supported the temporary tab-zoom extension. At 720×450, 768×365 and 320×640 effective CSS pixels, direct Contact entry and refresh worked with zero horizontal overflow. All nine focus positions cleared the ruler by at least 11.8px. Final gaps were approximately 16px and 42px. Changing browser zoom mid-scroll can preserve the previous scroll offset and show the preceding section. Re-entering Contact at the chosen zoom positions it correctly. Tested a 34px safe inset and shrinking the phone viewport to 390×476 while editing. The software keyboard and CSS viewports were emulated. No physical Realme 11 Pro or MSI Katana GF66 measurements, Safari, Firefox or assistive technology checks were available.

## Engineering checks

| Check | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 filenames and sizes matched |
| `node --test tools/content.test.mjs` | 16/16 passed, 14 original and two added |
| `npm run lint`, `npm run typecheck` | Passed |
| `npm run build` | Next 16.5.3 generated 6/6 static targets, all three published studies present, no extra study directories |
| `npm run test:e2e -- --workers=1 contact.spec.ts navigation.spec.ts` | 49/49 passed on the initial calibrated implementation |
| `npm run test:e2e -- --workers=1` | 234/234 passed with one worker in 2.9 minutes, zero failures or skips |
| `git diff --check`, `git status --short --untracked-files=all` | Clean diff check with Windows line-ending advisories. 17 modified and five new files, all unstaged |

The 211 retained cases cover Foundation 10, Home 26, About 17, navigation 26, Experience 22, Cognizant 23, Wild By Nature 18, Selected Work 24, Inventory API 24 and Skills 21. Contact adds 23 cases, including 16 responsive checks.

The new cases cover the four channels, project query persistence, direct entry, refresh, scroll and history, return from each study, native disclosure without scripting, touch, reduced motion, keyboard, field labels, input types, focus recovery, disabled submission and network interception. Existing tests now expect six live links, include Contact stops and scroll to the new end of Skills above Contact. The original draft utility test remains isolated from Contact.

Two early full attempts were stopped after failures. The first exposed deferred decoding of a distant lazy image in About at 768×1024 and 412×924. An intermediate eager test setup confirmed the issue. The next run showed the cable could also be requested too early at Home in the Cognizant and Experience request checks. The final implementation gates the cable with IntersectionObserver, with a 240px approach margin. The original About test and media request assertions are intact. The final no-script test explicitly decodes the graphic. No test skips, forced clicks or raised timeouts. Initial evidence is retained in `full-results/` and `complete-results/`. The final run is recorded in `regression.log` and `regression-results/.last-run.json`. The runner emitted a console color warning.

## Prior sections and export

All 24 paired captures and rounded geometry records matched. Compared Home, About with the Kolkata photo, Experience, Selected Work, Skills, Cognizant, Wild By Nature and Inventory API at all three primary sizes using reduced motion for repeatable frames. The newly active Contact link changes the ruler's interaction semantics. Its inactive appearance on earlier pages matched the baseline. The full suite tests live playback separately. See [comparison records](../artifacts/review/4b/after/log.json).

The temporary production server and localhost development preview both returned 200 and correct active labels for [Home](http://localhost:3000/#home), [About](http://localhost:3000/#about), [Experience](http://localhost:3000/#experience), [Projects](http://localhost:3000/?project=inventory-api#projects), [Skills](http://localhost:3000/#skills), [Contact](http://localhost:3000/#contact), [Cognizant](http://localhost:3000/experience/cognizant/), [Wild By Nature](http://localhost:3000/experience/wild-by-nature/) and [Inventory API](http://localhost:3000/projects/inventory-api/).

## Changed files

- `AI_HANDOVER.md`
- `DEVELOPMENT_PROGRESS.md`
- `docs/ACCEPTANCE.md`
- `docs/ARCHITECTURE.md`
- `docs/CONTACT_REVIEW.md`
- `docs/DESIGN.md`
- `docs/EDIT_CONTENT.md`
- `docs/REFERENCES.md`
- `docs/STACK.md`
- `public/media/contact-cable.webp`
- `src/components/SectionRuler.module.css`
- `src/components/SectionRuler.tsx`
- `src/components/sections/Contact.module.css`
- `src/components/sections/Contact.tsx`
- `src/components/sections/index.ts`
- `src/content/contact.ts`
- `tests/e2e/cognizant.spec.ts`
- `tests/e2e/contact.spec.ts`
- `tests/e2e/inventory.spec.ts`
- `tests/e2e/navigation.spec.ts`
- `tests/e2e/skills.spec.ts`
- `tools/content.test.mjs`

## Recovery and handoff

All review artifacts are local under ignored `artifacts/review/4b/`. The gallery decoded 55 images and all 107 local links resolved. Inspect Git state, both logs, the saved test status and the gallery before repeating work. Use Node 24 from the application root. If the dev server has stopped, use `npm run dev`. Playwright manages its own static preview on port 4173. Wait for owner review of Contact.

The next separately authorized scope is Web3Forms for `Techlead-ANKAN.com_Contact_Form`. See [the architecture handoff](ARCHITECTURE.md#contact-behavior) for provider checks, public configuration, spam protection, duplicate prevention, validation, recovery and mocked tests. A live test requires explicit approval.

Suggested commit after approval is `feat(contact): add responsive contact section and accessible message form UI`.
