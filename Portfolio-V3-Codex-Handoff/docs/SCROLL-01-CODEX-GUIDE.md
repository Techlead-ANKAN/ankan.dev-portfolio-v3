# SCROLL-01 — Developer Stack Navigation

## Authorization
Implement the owner-approved layered scrolling concept in the existing portfolio. Do not stage, commit, push, deploy or begin another milestone. Stop for manual approval.

## References and audit
Inspect `../Reference/Scroll Animation/Portfolio-Scroll-Preview.mp4` relative to the application root (locate it in the workspace if necessary). Report if unavailable. Read AGENTS.md, START_HERE.md, AI_HANDOVER.md, DEVELOPMENT_PROGRESS.md, docs/DESIGN.md, docs/ARCHITECTURE.md, docs/ACCEPTANCE.md and existing responsive/blog reviews. Preserve local changes. Record baseline screenshots, performance and tests before editing.

## Scope and motion
Apply only to Home, About, Experience, Projects, Skills and Contact on the main portfolio. Keep blog, articles, case studies and PDF viewers naturally scrolling. Preserve existing layout, typography, colors, content and navigation.

- Incoming section rises over the temporarily anchored outgoing section; outgoing layer subtly recedes in depth. Reverse naturally on upward scroll.
- Suggested starting values: outgoing scale 1 to 0.96, incoming translation 100% to 0%, settling 350–550 ms, brief orange edge guides 150–250 ms. Refine against the video, not arbitrary effects.
- At rest restore original transforms, alignment and readability. No blank flashes, clipping, permanent overlap, heavy blur or excessive rotation.
- Use restrained registration marks and progressive content motion only where consistent with the approved reference.
- Assist settling after deliberate scrolling using progress, direction and velocity; avoid accidental snapping and allow immediate interruption. Preserve native scrollbar and user control.
- Do not force all sections to 100vh. Account for real viewport height, ruler clearance and dynamic content. Long sections must remain fully readable before transitioning. Contact terminates naturally without trailing artificial space.

## Navigation and accessibility
Keep the existing fixed six-destination bottom ruler and continuously synchronize its indicator with transition progress. Ruler clicks must navigate efficiently without playing every intermediate transition. Preserve URL fragments, direct deep links, refresh, back/forward and returns from blog/case studies. Avoid history spam and feedback loops.

Support wheel, trackpad, touch, scrollbar dragging, keyboard arrows, Page Up/Down, Home/End, Space and Shift+Space. Do not intercept form input. Preserve semantic reading order, visible focus, pointer access and zoom. Respect prefers-reduced-motion with natural scrolling. Use simplified mobile/tablet behavior where full pinning harms usability; preserve approved mobile layouts and orientation handling.

## Architecture and performance
Audit native sticky positioning, transforms, IntersectionObserver, requestAnimationFrame and native scroll APIs first. GSAP ScrollTrigger is optional if justified; explain dependency size, licensing, maintenance and static export compatibility. Native scroll should remain the source of truth. No competing smooth-scroll libraries or unnecessary WebGL. Handle Strict Mode, mounting/unmounting, route changes, resize, orientation, font/media loading and dynamic heights. Clean up observers, listeners, timelines and animation frames. Prevent hydration errors and stale measurements.

Target smooth 60 FPS on capable desktop hardware; measure actual performance. Prefer compositor-friendly transforms, avoid layout thrashing and excessive GPU layers, stop unnecessary work when inactive. Compare LCP, CLS, bundle size and frame behavior against baseline.

## Protection requirements
Preserve homepage CTAs, floating Blog button, blog content/media/publication dates, case studies, skills interactions, video playback, PDF previews/downloads, LinkedIn links, contact form, splash screen, responsive layout and SEO. All content must remain available in static HTML. Preserve headings, anchors, structured data, sitemap, robots and canonical domain https://techlead-ankan.in. No unrelated redesign or new indexable routes.

## Verification
Test Chromium, Firefox and WebKit. CSS viewports: 320x568, 360x800, 390x844, 412x915, 768x1024, 1024x768, 1280x720, 1366x768, 1440x900, 1536x864, 1920x1080, 2560x1300, 2560x1440, 3440x1440. Test zoom, continuous resizing and orientation. Use CSS viewport rather than physical screen resolution.

Automate all adjacent forward/reverse transitions, interrupted transitions, rapid reversals, slow/fast scroll, settling, ruler sync, direct navigation, deep links, history, long content, Contact termination, resize mid-transition, reduced motion, mobile touch, route cleanup, overflow and content accessibility. Test populated/empty content configurations. Run existing regression, lint, TypeScript, build and static HTTP checks. Do not weaken existing tests. Report actual physical-device and Safari verification limitations.

## Checkpoints
A. Audit architecture and reference; record baseline and select approach.
B. Implement core layered transitions and alignment.
C. Implement settling, ruler, fragments and history.
D. Responsive, accessibility and long-content behavior.
E. Cross-browser, regression, performance and visual refinement.
F. Documentation, review evidence and handover.
Persist each checkpoint in AI_HANDOVER.md and DEVELOPMENT_PROGRESS.md so another session can resume after interruption.

## Review and completion
Create `artifacts/review/scroll-01/` with before/after screenshots, intermediate frames, all six resting states, laptop/monitor/mobile recordings, forward/reverse and ruler interaction recordings, reduced-motion demonstration and performance/test reports. Clearly distinguish implementation recordings from concept video.

Create `docs/SCROLL_ARCHITECTURE.md` and `docs/SCROLL_REVIEW.md` using the supplied templates if present. Update relevant architecture and acceptance documentation. Report chosen approach, timings, responsive behavior, lifecycle, performance, accessibility, browser results, regressions, changed files, local preview instructions, limitations, manual approval checklist and recommended Conventional Commit message. Distinguish verified results from targets. Stop for owner approval without staging, committing, pushing or deploying.
