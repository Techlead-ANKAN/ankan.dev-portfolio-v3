# 4C · Web3Forms message form

**Engineering verified with mocks. Owner visual review, inbox receipt and Reply-To verification are pending.** Baseline was clean master at `fc81726` with 4B approved. No live submissions, dashboard changes, publication or 5A work.

[Review Contact](http://localhost:3000/#contact) · [Local gallery](../artifacts/review/4c/index.html) · [All measurements](../artifacts/review/4c/final/matrix.json) · [Zoom results](../artifacts/review/4c/zoom/log.json) · [Regression log](../artifacts/review/4c/full.log)

## Owner review

1. Open Contact and choose **Write a message**. Inspect the [phone](../artifacts/review/4c/final/idle-390x844.png), [laptop](../artifacts/review/4c/final/idle-1440x900.png) and [monitor](../artifacts/review/4c/final/idle-2560x1440.png) views. Use the gallery for mocked outcomes. A valid submission from the ordinary configured site is live.
2. For the separate live check, confirm the recipient and allowed localhost settings on `Techlead-ANKAN.com_Contact_Form`. Use a reply address you control, preferably different from the destination. Send **one** message labelled “Portfolio 4C manual localhost test” with no sensitive content.
3. Confirm the message reaches the intended inbox. Check spam and the dashboard if needed. Verify the subject “Portfolio enquiry” and sender label “Ankan Maity Portfolio”. Choose Reply and confirm it targets the visitor’s address. No reply needs to be sent.
4. If acceptance is uncertain, check receipt before retrying. Provider acceptance alone cannot confirm inbox delivery. Share only the outcome. Do not paste the key or private correspondence in the logs.

## Setup and hosting

The owner-supplied identifier is configured locally. For another checkout, copy the blank `.env.example` to `.env.local` at the app root if absent. Assign the form’s public access key to `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Keep the local file ignored. Use Node 24 and restart `npm run dev` after changing it. A missing or whitespace-only value disables sending and leaves direct email available.

Set the same variable in the host’s **build** environment before `npm run build`. Next embeds the public submission identifier in client JavaScript. Anyone can inspect the static bundle. Never put private credentials there. Rebuild the export whenever the value changes. Use `npm run preview` at [127.0.0.1:4173](http://127.0.0.1:4173/#contact) to inspect `out/`. Stop that preview before running Playwright. After an authorized deployment, check the production website URL, spam settings, quota and recipient in the dashboard. If a host restricts outbound connections, allow the submission origin in its connect policy.

## Submission behavior

- [Web3Forms API](https://docs.web3forms.com/getting-started/api-reference) and [Reply-To](https://docs.web3forms.com/getting-started/customizations/custom-reply-to) specify the client POST and default reply address. The JSON allowlist includes only access_key, name, email, message, subject and from_name. The dashboard routes messages. The visitor cannot set recipients or redirects.
- Trim before dispatch. Name allows 100 characters for personal names, email 254 for a conventional address and message 5,000 for an enquiry. Native length constraints count UTF-16 code units. Inline errors identify invalid controls and focus the first one. Direct email never includes draft text.
- The privacy line discloses Web3Forms processing before submission. No app-side storage, logging, backend or automatic retry. One pending request locks the fields. The live region announces progress. Escape closes the panel and returns focus. Closing the panel does not cancel an already submitted request.
- Only a successful HTTP response containing JSON with boolean success true clears the draft. Rejection, rate limits, malformed data, server errors, abort, offline and a 15-second timeout preserve it. No provider error text is reflected. A network interruption can occur after acceptance.
- The hidden [botcheck checkbox](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection) rejects checked traps locally. It and browser validation can be bypassed. [Free hCaptcha](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha) remains an owner decision because it adds a third-party challenge and requires matching dashboard settings. No CAPTCHA scripts load.

## Evidence

| Check | Verified result |
| --- | --- |
| `node tools/check-references.mjs "../Reference"` | 31/31 names and sizes |
| `node --test tools/content.test.mjs` | 17/17 including all 16 earlier tests |
| `npm run lint`, `npm run typecheck` | Both passed |
| `npm run build` | Next 16.5.3 generated 6/6 static targets including both employers and Inventory |
| Blank-key build | 6/6 with process-only whitespace override. [390px](../artifacts/review/4c/unconfigured-390.png) and [1440px](../artifacts/review/4c/unconfigured-1440.png) showed unavailable status, disabled Send, direct email and zero submissions |
| `npm run test:e2e -- --workers=1` | 246/246 in 3.6 minutes, zero skips. 234 retained and 12 new. Process-only NODE_OPTIONS used --max-old-space-size=256 --max-semi-space-size=4 |
| `git diff --check` and `git status --short --untracked-files=all` | Whitespace clean. 12 modified, four new, none staged |
| Localhost | [Contact](http://localhost:3000/#contact), [Cognizant](http://localhost:3000/experience/cognizant/), [Wild By Nature](http://localhost:3000/experience/wild-by-nature/) and [Inventory](http://localhost:3000/projects/inventory-api/) returned HTTP 200. Configured Send enabled. Zero submissions |

The first targeted run passed 34/35. Disabling Send lost focus and prevented keyboard Escape after timeout. Focus now moves from the button to the live status first. The focused timeout assertion and all 12 submission tests passed before full regression. Mock coverage includes the request allowlist, whitespace, lengths, invalid email, duplicate submits, botcheck, pending, clear-on-acceptance, HTTP and logical failure, 429, malformed responses, offline, abort, timeout and explicit retry. Contact coverage retains the no-script fallback, keyboard, history, touch and safe-area checks.

### Visual results

Chromium 161, DPR 1, 100% zoom. The 16 sizes from 4B each passed six views covering overview, idle, invalid, pending, rate-limited and accepted. All 96 had zero horizontal overflow, correct Contact marker and more than 12px clearance after natural scrolling. The initial privacy line introduced 21px of idle scrolling on 390×844. Adjusted the first gap and bottom padding while retaining control sizes. Tight screens and extra errors can scroll. The 320px invalid form needs 243px of vertical travel. On 1440×700 all states fit with at least 21px clearance.

| View | Idle panel width | Idle Send clearance |
| --- | --- | --- |
| 390×844 | 342px | 24px |
| 1440×900 | 603px | 109px |
| 2560×1440 | 1006px | 157px |

[Earlier pages](../artifacts/review/4c/after/log.json) matched all 24 reduced-motion captures pixel for pixel. Contact initially differed when comparing reduced motion to normal motion. Matching the approved 4B motion preference gave [three exact overview matches](../artifacts/review/4c/normal/log.json). The gallery contains 101 verified images, including full scroll captures and mocked states.

Chromium 159 native 200% zoom reflowed to 720×450, 768×365 and 320×640 without horizontal spill. All 12 field and button focus checks cleared the ruler by at least 8px. Tests included an emulated 34px safe inset, touch, a shortened keyboard viewport and reduced motion. Physical keyboards on phones, screen readers, Firefox and Safari remain unverified. Dashboard configuration, quota, production URL, actual delivery and Reply-To remain owner checks.

## Files and recovery

- Configuration and UI include `.env.example`, `src/content/contact.ts`, `src/components/sections/Contact.tsx`, `Contact.module.css` and `submitMessage.ts` in the same component directory.
- Tests include `tools/content.test.mjs`, `tests/e2e/contact.spec.ts` and `tests/e2e/message.spec.ts`.
- Documentation includes `AI_HANDOVER.md`, `DEVELOPMENT_PROGRESS.md` and `docs/{ACCEPTANCE,ARCHITECTURE,DESIGN,EDIT_CONTENT,STACK,MESSAGE_FORM_REVIEW}.md`.
- Ignored local evidence is in `artifacts/review/4c/`. Prefer `final/`, `normal/`, `after/`, `zoom/`, `full.log` and `full-results/.last-run.json` over preliminary captures. The temporary blank-key check used `unconfigured.cjs` against the unconfigured export before restoring the normal build. Keep traces and the local configuration private.

Resume at owner review. Reuse the verified evidence unless source changes. Suggested commit after approval is `feat(contact): submit portfolio messages through Web3Forms`.
