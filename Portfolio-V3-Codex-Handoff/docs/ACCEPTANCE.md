# Acceptance checks

Run the relevant checks for each stage. Keep evidence in a local, ignored folder such as `artifacts/review/01-home/`. Capture the implementation in a browser at 100% zoom with device scale factor 1 for exact pixel comparisons. Wait for fonts and images. Pause moving media at a consistent frame.

## Responsive review gate

Apply [the design rules](DESIGN.md#responsive-rules) to every milestone, section and case study. Before implementation read both documents. Keep local evidence under `artifacts/review/<milestone>/`. At every checkpoint record changed files, checks, limitations and the next action in both tracking documents.

- [ ] Compare before and after screenshots at 390×844, 1440×900 and 2560×1440, including complete scrollable sections. Capture the latest static export with fonts and images ready, consistent decoded frames and the correct active label. Record CSS inner width and height, DPR, zoom and ruler height. Use 100% and DPR 1 for comparisons. Include any owner-reported dimensions.
- [ ] Audit every available section and case study at those sizes plus 320×640, 412×924, 768×1024, 1024×768, 1280×720, 1366×768, 1440×700, 1536×730 and 1920×1080. Inspect the screenshots for type hierarchy, line wraps, spacing, grouping, density, alignment, image ratios, labels and ruler clearance. Check the final item after scrolling. Explain deviations with measurements and owner feedback.
- [ ] Test native 200% zoom, 320px reflow, safe areas, keyboard outlines and touch. Verify direct fragments, reload, marker, history and no-script content. Check overflow, layout shifts, font and media errors, unchanged CTA behavior and unavailable routes. Report the browsers and devices actually tested.
- [ ] Log concurrent currentTime samples and loop boundaries for both Experience overviews. Check offscreen and hidden suspension, individual pause persistence and explicit resume, reduced motion, blocked playback and fallback. Employer selection must never gate playback. Keep overview and detail sources separate.
- [ ] Run regressions against the fresh build. Review the evidence visually and obtain explicit owner acceptance before proceeding. Automated success alone does not grant visual approval.

## Capture matrix

| View | Required checks |
| --- | --- |
| 390×844 | Home, About, Experience, Projects, Skills, Contact and form. Confirm tap targets, safe area and no horizontal overflow. |
| 390 px wide, full page | Compare Inventory detail to the 1180 px tall reference and Cognizant detail to the 1360 px reference. Verify scrolling at 844 px viewport height. |
| 1440×900 | Compare full desktop compositions, text wraps, balanced columns and ruler position. |
| 2560×1440 | Check maximum widths, image sharpness and marker alignment. |
| 320, 768 and 1024 px wide | Look for wrapping, overlap, keyboard obstruction and clipped media. |

## Interaction checks

- [ ] Home displays two name lines, the orange dot, four ordered stack labels and working “See my work”. Test all six destinations and browser back/forward. In stage 1 allow only clearly marked local placeholders.
- [ ] Tab through each page. Focus is visible, follows reading order and stays clear of the ruler. At 200% text zoom the layout remains usable.
- [ ] Select each project with a keyboard and touch. No stale caption or URL remains. Open the case study directly, then return to the same item.
- [ ] Verify the same Inventory media URL in both places. Test pause, expansion, Escape, focus return, reduced motion and network failure. Stop inactive project previews.
- [ ] Confirm that the two Cognizant videos appear in the right views. Test the described threshold at 100,000 and immediately above it against the supplied narrative.
- [ ] Check the public email recipient and both profile URLs. Verify Write a message, the three labelled fields, required markers, autocomplete, Escape, mobile Back and return focus. Without JavaScript or configuration verify disabled Send and the direct email fallback. Check mobile keyboard clearance and the All sections control. See [4B review](CONTACT_REVIEW.md).
- [ ] In a configured build intercept all submissions. Check trimmed fields, limits, validation focus, botcheck, no duplicate requests, keyboard access, pending status, strict acceptance, offline, timeout, malformed responses, rejection, 429, draft retention and manual retry. Review [4C](MESSAGE_FORM_REVIEW.md) across the matrix and at 200% zoom. Keep actual inbox and Reply-To verification separate and owner-operated.
- [ ] In a temporary copy, add a social handle, one skill, a company, a case study and a project. Change heading text, an accent color and navigation order. Confirm updates without component edits. Check long names, empty lists, hidden records and missing icons.
- [ ] Build the static site. Confirm all visible case studies open on direct navigation and hidden or absent studies have no exported route. Confirm responsive tabs or lists can grow and no example URLs remain.
- [ ] Check optional links, metadata, social previews and unknown slugs. Remove placeholders and confirm there are no broken links or runtime errors before release.

## Splash regression gate

- [ ] Check a new tab, reload before completion, another tab, direct section hashes, retained projects, all study URLs and back/forward. Verify the first route survives the transition and the same tab never replays it.
- [ ] Check no script, blocked storage, reduced motion at entry and mid-animation, immediate keyboard and touch access, and a deliberately stalled animation.
- [ ] Verify 1650ms normal playback, clearance inside safe insets, dynamic height, landscape, native zoom, delayed fonts and zero shifts. Compare previous views with the intro dismissed. See [4D evidence](SPLASH_REVIEW.md).

## Verification commands

For the proposed npm setup run each configured command from the project root. Record pass, failure or skipped with reason. A missing test suite is an outstanding task.

```sh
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

For modular editing checks, use an isolated content-only build. Verify added and hidden employers and projects, changed ordering and default selection, additional sections and long text, and separate media and link configuration. Confirm empty and mixed study collections export successfully and return normal HTTP 404 for unavailable paths, including the reserved build parameter and data files. Always run the complete npm build with its prebuild and postbuild steps. The [5A report](MODULAR_CONTENT_REVIEW.md) and [editing guide](EDIT_CONTENT.md) document the tested workflow.

For release, review indexability, private data exclusion, media rights, link accuracy and rollback steps. Publish only on the owner's request. Smoke-test the actual deployment and record the working revision.

### Final responsive regression gate

- Check the complete viewport matrix in [the final responsive review](FINAL_RESPONSIVE_REVIEW.md), including landscape, intermediate widths, the 480px height boundary, 320 CSS pixel reflow and ultrawide. Verify useful content can scroll above the ruler and keep controls operable at short heights.
- Verify native browser zoom at 100%, 125%, 150% and 200%. Sample at multiple device pixel ratios, with simulated safe areas and a reduced viewport while typing. Record physical device and assistive technology checks separately.
- Verify Chromium, Firefox and WebKit on the built static export. Check direct fragments and early reload, native loop playback, independent pause and replay, hidden/offscreen suspension and reduced motion. Windows WebKit may expose media requests only at the HTTP server and report rendered video dimensions. Verify both the loaded asset and the displayed aspect ratio.
- Rebuild isolated content fixtures with long text and missing optional resources. Check published and empty collections and the reserved 404 paths. Compare baseline images at approved widths and document the intended changes at landscape sizes.

### Skills regression gate

- [ ] Confirm six live ruler destinations including Contact, direct entry, reload, scrolling, back/forward and project query retention from the index.
- [ ] Check the 20-second loop. The single letter fails validation. No write or storage signal fires until the corrected name passes validation. The successful response arrives before the React update.
- [ ] Verify SVG and mobile markers, stage text separation, 44px controls, keyboard and touch, pause across hiding and scrolling, replay, reduced motion and no-script text. Verify concurrent employer previews and independent project playback.
- [ ] Compare the [4A measurements](SKILLS_REVIEW.md) and screenshots at normal and 200% zoom. On short phones check the last row and form after scrolling above the ruler.

## Developer Stack regression gate

Use the [SCROLL-01 review](SCROLL_REVIEW.md) for measurements and local recordings. After changing sections, motion, sticky spacing or media layout, build the export and run `npm run test:e2e -- --workers=1 scroll.spec.ts navigation.spec.ts` with port 4173 free, then the full suite.

- Check the five adjacent transitions in both directions. Verify the moving marker, interruption, long-section end clearance, no scroll tail and untransformed resting sections. Test short Home at 320 × 568 and WebKit desktop at an exact half-screen offset.
- Exercise native wheel, drag, touch, keyboard focus, zoom, orientation, reduced motion and live resizing. Verify direct anchors and history without intermediate entries. Check the project dialog during a transition and edit the Contact fields without scroll interference.
- Keep study, blog and PDF navigation independent. Test empty and extended data in an isolated build. Compare actual frame intervals, layout stability, payload sizes and screenshots at the primary sizes. Retain the physical-device and owner review gate.
