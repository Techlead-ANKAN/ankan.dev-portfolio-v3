# Developer Stack — Architecture

SCROLL-01 · 30 December 2026 · Local implementation. See [review and measurements](SCROLL_REVIEW.md). Owner approval pending.

## Existing architecture and baseline

The index renders the ordered section registry once inside Container. Each standard section has a stable ID and a single composition div. Home includes the ruler allowance in its own block. Subsequent sections reserve space through the existing margins, usable minimum height and trailing sticky nav. Some sections are taller than the viewport. The shared layout also renders AnkanSplash and PortfolioNavigation. The latter omits both the ruler and floating Blog link on reading routes. Case studies retain a fixed active destination.

The original ruler discovered section IDs, observed size and subtree changes, coalesced document reads in requestAnimationFrame and animated a pin between discrete links. The baseline at 6065c98 is in the local review folder. No section component, theme, route, content or media file changed.

## Approved motion reference and interpretation

The supplied 1920 × 1080 preview lasts 21.13 s. Home gives way to About around 1.8–2.8 s. At 2.18 s the upper sheet spans roughly 91% of the frame and the incoming leading edge about 95%. The dark dotted surface, thin side ticks, black and grey sheets, orange edge, small crosses and numbered tab are transient. At 4.8 s the same mechanism reveals Experience. Skills and Contact land by 12.2 s and 14.4 s respectively. Around 15.88 s Contact descends to uncover Skills. The final view returns to Home.

Only the motion and temporary edge graphics come from the concept. The actual live sections, fixed Blog affordance, type sizes and existing ruler geometry take priority over the preview's stylized content. No player, mockup, secondary header or automatic timed tour ships on the page.

## Chosen approach and alternatives

Use the native scrollport, ordinary links and the existing ruler's frame scheduler. Absolute scroll position determines the visual state, including when direction changes partway through a transition. Native sticky still handles the bottom ruler. Making all six anchors sticky would interfere with their natural positions, long content, media visibility and fragment targeting. Only the two active compositions are transformed. IntersectionObserver remains responsible for media visibility. It does not provide a sufficiently continuous progress signal for the ruler. No GSAP, smooth-scroll runtime, canvas or WebGL dependency was introduced.

## Section geometry and long-content handling

Read the untransformed section rectangles, actual ruler height, viewport height and root client width before paint writes. For the next top B, previous top A and viewport height H, the transition span is min(H, B − A). Progress is (span − B) / span. Only positive travel while B remains above the one-pixel arrival tolerance activates a pair. Until then the reader can reach the entire previous section, including its last usable row. The overhang shifts the outgoing transform origin to the visible part of a tall section. Nothing is pinned after Contact. There are no extra spacers, document height overrides or nested scrolling regions.

The original positive translation on the sticky last child temporarily inflated the reported scroll range on short phones. Its negative bottom inset now gives Home the same clearance without the extra range. The desktop index excludes its section subtrees from scroll anchoring while motion is allowed. This prevents WebKit from compensating for movement with additional scrolls. Fragment targets remain in the normal flow.

## Scroll state, transitions and settling

- `src/components/developerStack.ts` owns the active pair. The depth envelope is sin(π × progress). At midpoint the back composition has scale 0.91, opacity 0.73 and a downward inset of 5.2% of viewport height in addition to cancelling the native travel. The front scales to 0.95. Its decorative paper alone pitches up to 3.1 degrees. Content never rotates. These dimensions reflect the observed reference frame rather than the guide's provisional 0.96 scale.
- The incoming panel rises with the actual document. The extra negative offset subtracts the remaining ruler allowance. A short initial reveal masks the leading edge behind the ruler. The tab fades over the first and last fifth of travel. Guides follow position, so a reader can pause mid-transition without a separate clock. A reverse gesture retraces the same curve.
- `src/app/stack.css` is imported on the index. It decorates the first composition div and section with non-interactive pseudo-elements. The empty alternative on the station label avoids announcing duplicate navigation. Perspective is bounded by the incoming section height. The main paint area temporarily clips projected edges only. Section sizes and text wrapping stay intact. When the pair is released, all associated attributes, custom properties, temporary clipping and promotion hints are removed.
- `src/components/scrollAssist.ts` observes vertical wheel and trackpad events passively. The prior scroll sample accounts for Chromium applying compositor movement before wheel dispatch. A 150 ms quiet period, 48 CSS px minimum net travel and directional progress of 28% (14% at an estimated speed above 1.5 CSS px/ms) distinguish a deliberate move. A gesture already crossing a boundary uses the closer endpoint. Small movements stay where the user left them. No input is prevented.
- A qualifying gesture completes the remaining distance with cubic ease-out over 350–530 ms. Each frame writes an instant native scroll position. An unexpected external displacement over 1 px, a new gesture, key, focus change, press, navigation, visibility change, geometry change or teardown cancels the pending work. Touch momentum, scrollbar dragging and keyboard scrolling have no timed completion.

## Ruler synchronization, fragments and history

The semantic current label follows the existing 40% viewport line and document end. During motion the pin interpolates between measured centers. Each adjacent link receives its own offset so the marker remains in place across the React handoff. An in-flight discrete animation is cancelled when tracking starts. Native link jumps still use the existing short marker animation. Phone Contact retains the full link row while crossing the boundary and the original compact toggle at rest.

Normal anchors preserve hashes and project queries. Scrolling never writes history or updates the URL. Direct clicks do not animate through intervening sections. The existing one-time initial fragment recovery excludes back/forward restoration. Case studies bypass the controller. Blog and article pages do not mount it.

## Responsive and reduced-motion fallbacks

Layered depth requires at least 64rem width and 32rem height in CSS media queries, enabled site motion and no reduced-motion preference. A 1024 × 768 landscape tablet can use the stack. Narrow or short layouts keep native content movement and the continuous marker. Reduced motion also removes interpolation and assisted movement. Tab releases the stack before focus navigation. Editable controls retain browser behavior. The project dialog's existing inert state suspends tracking and removes transformed ancestors so its fixed viewport and focus cycle remain intact.

## Lifecycle and cleanup

The index starts in unenhanced static HTML. The client effect attaches after hydration. ResizeObserver covers sections and ruler, including font, media and content reflow. MutationObserver rediscovers inserted and removed sections and watches ruler inert state. Window resize handles orientation and zoom. Media queries update on preference and breakpoint changes. The effect disconnects all observers, aborts listeners, cancels pending animation, scroll and restoration frames, clears timers and removes temporary styles on cleanup. Repeated mounting does not duplicate content or listeners.

## Performance and dependency trade-offs

Only the active pair receives transform hints. Static text and media are never copied. A single scheduled measurement batches reads. Work ends at rest. Depth and opacity incur compositor cost, particularly in software rendering. See the [performance comparison](SCROLL_REVIEW.md#performance-baseline-versus-implementation) for separate GPU and software results. Runtime dependency cost is zero. The implementation itself adds CSS and client JS.

## Static export and SEO

The application still exports the same real section HTML, headings, anchors, JSON-LD, canonical origin, study documents, blog, sitemap and robots. There is no server runtime, new indexable destination, navigation API or reference asset in the export. The static host needs no special rewrite for the animation.

## Maintenance and configuration

Keep the six standard IDs, first-child composition structure and reserved ruler allowance. The station text and ordinal come from site.navigation. Custom destinations remain ordinary scroll targets. Adding motion to a custom destination requires verifying the composition contract and explicitly extending the supported IDs. Use site.motion.enabled for the existing global motion switch. Adjust depth in developerStack, input thresholds in scrollAssist, and appearance in stack.css. Keep the media query in sync with the WebKit anchoring guard. Run the [acceptance checks](ACCEPTANCE.md) after any geometry, focus or animation change.

## Known limitations

A partial user-controlled scroll can intentionally hold an intermediate frame. The speed of native scrolling and each platform's momentum determine time spent there. The browser lab cannot reproduce all device inertia, assistive technologies or iOS dynamic browser chrome. Physical Safari, touch hardware and owner sign-off remain separate.
