# Portfolio V3 · Cognizant case study · 2C

22 December 2026 · Engineering verified · Owner visual approval pending

[Open the study](http://localhost:3000/experience/cognizant/) or use the arrow beside Cognizant on [Experience](http://localhost:3000/#experience). Both the existing development server and the static export returned 200 for the study. The localhost development preview uses `npm run dev` in Portfolio-V3-Codex-Handoff. To check the built version independently use `npm run preview` on port 4173. Playwright starts and stops its own static server on that port.

[Local review gallery](../artifacts/review/2c/index.html) · [Mobile full scroll](../artifacts/review/2c/after/cognizant-390x844-full.png) · [Laptop](../artifacts/review/2c/after/cognizant-1440x900.png) · [Monitor](../artifacts/review/2c/after/cognizant-2560x1440.png)

## Delivery and scope

- Started on clean master at `14ede27` in `C:/IMPORTANT/Portfolio.Ankan.Latest`. The owner approved 2B and 2B.1 on mobile, laptop and monitor. Their responsive review requirements remain mandatory.
- The shared App Router template uses `studyParams`, a common publication check for links and slugs, and `studyMedia`. Only `out/experience/cognizant/index.html` was generated under experience. The browser test verifies the served response against the file. Direct entry, refresh, native return, keyboard focus, Back, Forward, no-script reading and real 404 responses for missing and unpublished slugs were tested. The Experience marker stays active with three working destinations. A native anchor restores fragment focus, with a narrowly scoped lint exception.
- Preserved System Architect Intern and April–July 2026 from owner content. The older reference says Pega Constellation Intern. The visible text identifies the training context. Typed data retains the existing descriptions, uses the reference heading and short captions, and includes the case data explanation.
- The adjuster verifies the submitted claim. The inclusive ₹1,00,000 boundary is tested along with ₹1,00,001. The clip shows the first amount approved by an adjuster at 4.4s. Its larger sample is ₹1,25,000. Manager review, return, correction, resubmission around 14.45s, recheck and approval agree with the text. No calculator or personal claim records were added.
- One production copy of the 21s, 1296×766 Cognizant detail MP4 and a WebP poster from 14.45s. All three exported videos match their private sources by SHA-256. No detail requests on Home or Experience. Desktop uses the uncropped film. Below a 34rem content width the same clock drives a vertical HTML diagram with an SVG correction path. The permanent text covers both branches and the return loop. No additional expansion control was needed.
- The overview uses a shared visibility boundary and independent controls. The study observes its own figure. In the saved production touch run the two overview clocks advanced from 0.456s to 0.894s together. The study advanced from 0.542s to 0.979s, paused at 1.034s and resumed to 1.463s. A real hidden tab paused playback at 1.5185s and restored it to 2.0698s. Manual pause persisted at 2.0714s. Tests also cover reduced motion, explicit opt-in, simulated autoplay rejection, failure fallback and offscreen suspension.

## Visual verification

The first version required 1398px at 390px width and excess scrolling on both short laptops. Calibrated server-rendered captions, heading, frame and spacing independently. Wider layouts use 39% and 56% columns and a height-bounded frame. Short desktop rules apply from 64rem width up to 48rem height. At 390px the new diagram starts around y425, measuring 342×362 against the guide’s 342×361. Changes in wrapping reflect the owner text and 2B.1 limits.

Production Chromium, 100% zoom, DPR 1, fonts loaded, frame at 14.45s. All 13 sizes showed the Experience marker and zero horizontal overflow. Last-line clearance is measured at the end of natural scrolling.

| CSS viewport | Document height | Diagram or video | Ruler clearance |
| --- | ---: | ---: | ---: |
| 320×640 | 1337 | 272×362 | 24px |
| 390×844 | 1359 | 342×362 | 24px |
| 412×924 | 1388 | 362×362 | 24px |
| 768×1024 | 1375 | 564×333 | 24px |
| 1024×768 | 768 | 504×298 | 59px |
| 1280×720 | 720 | 593×350 | 34px |
| 1366×768 | 768 | 636×376 | 38px |
| 1440×700 | 700 | 567×335 | 31px |
| 1440×900 | 900 | 708×418 | 68px |
| 1536×730 | 730 | 588×348 | 33px |
| 1920×1080 | 1080 | 943×557 | 66px |
| 2560×1440 | 1440 | 1254×741 | 96px |
| 390×1360 | 1360 | 342×362 | 25px |

Native 200% zoom produced 720×450, 768×365 and 320×640. The study and three approved sections reflowed without horizontal overflow. Safe area testing emulated 32px above and 34px below. The 36 previous-section pairs matched pixel for pixel after suppressing an unintended ring around the noninteractive fragment target. Interactive rings remain. Saved evidence was reused during recovery.

Review files are ignored under `artifacts/review/2c/`. The 94 local gallery file links resolve. Use `after/` for final screenshots and measurements, `before/` and `overview/` for the prior sections, `regression.json` for the pixel comparisons, `playback.json`, `tab.json` and `zoom/log.json` for measured behavior. Supplemental full-scroll captures combine visible regions with the ruler at the end.

## Regression and recovery

The interruption left the earlier 123/124 result on disk, no newer completed report. Saved its error context under `recovery/interrupted-results/` before rerunning. Playwright had resolved the correct Cognizant anchor, but stalled during actionability checks before the click. A previous run also hit Chromium ERR_INSUFFICIENT_RESOURCES during reload. Resource pressure is plausible. The exact cause of the isolated click stall cannot be established from the saved log. There was no evidence of a missing route or a failed hydration. The diagnostic assertions now wait for the active marker, link in viewport and accessible player state before and after control interaction. No timeout increase, forced click, skipped tests or removed assertions.

The original 101 checks were retained with the new link eligibility and tab order, and screenshot destinations now protect older evidence. Added 23 case-study checks. The link and playback test passed **five consecutive isolated runs** on the fresh export. Check logs are in `artifacts/review/2c/recovery/`.

| Command in application root | Result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 names and byte counts |
| `node --test tools/content.test.mjs` | 9 passed, zero failed or skipped |
| `npm run lint` and `npm run typecheck` | Passed |
| `npm run build` | Next.js 16.5.3 static export passed on Node 24.7.0 |
| `npm run test:e2e -- --workers=1` | 124 passed in 57.2s, zero failed or skipped |
| `git diff --check` | Passed |
| `git status --short --untracked-files=all` | Unstaged files listed below |

## Files and limitations

**Modified**

- `AI_HANDOVER.md`
- `DEVELOPMENT_PROGRESS.md`
- `docs/ARCHITECTURE.md`
- `docs/EDIT_CONTENT.md`
- `docs/REFERENCES.md`
- `src/app/layout.module.css`
- `src/components/PreviewPlayer.tsx`
- `src/components/SectionRuler.tsx`
- `src/components/sections/Experience.module.css`
- `src/components/sections/Experience.tsx`
- `src/content/experience.ts`
- `src/content/selectors.ts`
- `src/content/types.ts`
- `tests/e2e/about.spec.ts`
- `tests/e2e/experience.spec.ts`
- `tests/e2e/home.spec.ts`
- `tests/e2e/navigation.spec.ts`
- `tools/content.test.mjs`

**Untracked**

- `public/media/Cognizant-Claim-Routing.mp4`
- `public/media/Cognizant-Claim-Routing.webp`
- `src/app/experience/[slug]/page.tsx`
- `src/components/CaseStudy.module.css`
- `src/components/CaseStudy.tsx`
- `src/components/PlaybackScope.tsx`
- `src/components/StudyMotion.tsx`
- `tests/e2e/cognizant.spec.ts`
- `docs/COGNIZANT_REVIEW.md`

No dependency or lockfile changes. Private references and approved copy preserved. Tested Chromium on Windows with emulated devices. No physical-device, Safari, Firefox or screen-reader verification. The standalone About photo is still missing. Wild By Nature retains Full Stack Web Developer as in the approved local source. The mentor lookup clip demonstrates an API and database profile retrieval. It does not substantiate the PHP-to-MERN commerce migration, OTP, Razorpay, Cloudinary, admin or deployment claims. The draft stays unpublished and its clip private.

Suggested commit after review · `feat(experience): add responsive Cognizant claim-routing case study`

Wait for owner visual approval. Nothing staged, committed, pushed or deployed. Milestone 3A has not started.
