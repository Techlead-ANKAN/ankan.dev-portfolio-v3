# Design and motion brief

The following copy is an initial reference. Render the current src/content values everywhere so later edits update the live UI.

## Shared visual language

The Home references use a paper background `#F4F5F3`, ink `#181A1B`, muted copy `#53595A` and hairlines near `#CBCDCC`. Start with orange `#FF5719` for dots, arrows and the active marker. Use dark labels for readable text. Match the reference type with Inter and a compact monospace for technical labels. Check actual font files and metrics locally.

Use a generous grid, large tight headings, restrained motion and clear space around diagrams. Keep the composition free of added navigation bars, badges or cards. At 1440 px, begin with about 88 px side gutters. At 390 px use about 22 px. Use fluid spacing between targets.

## Layout targets

| Width | Starting behavior |
| --- | --- |
| 320–767 px | Stack in reading order. Keep all ruler destinations reachable. Use a scrollable ruler if six labels no longer fit. |
| 768–1023 px | Choose one or two columns based on available room. Preserve readable art labels and unclipped body text. |
| 1024–1919 px | Two-column layout where shown, calibrated against 1440×900. Reserve the ruler height. |
| 1920 px and above | Compare proportions against 2560×1440. Cap paragraph width and size the artwork separately. |

These ranges are implementation starting points. Let content wrap earlier if needed. Use natural vertical scrolling, especially on the tall mobile case studies. Avoid trapping scroll or shrinking the entire design to fit a viewport. Account for the mobile safe area and keyboard.

## Responsive rules

These apply to every new section and long case study. Compare the unmodified references and current browser at 100% across the [review matrix](ACCEPTANCE.md#responsive-review-gate). Preserve successful layouts. Record the owner's concern and measured reason for each change. Calibrate title, text, labels, controls, artwork, whitespace and grouping individually. Avoid transforms, CSS zoom, global type reductions, forced one-screen heights and hidden overflow as fitting techniques.

- **Shared space.** In `src/content/theme.css`, `--view-height` uses 100vh then 100dvh when supported. `--usable-height` subtracts `--ruler-height`. The ruler reserves 5.6875rem on phones and clamp(6rem, 6.34vw + 1.875rem, 12rem) from 48rem. At width ≥64rem and height ≤48rem use clamp(6rem, 7.2vw, 7.75rem) to recover room on short laptops. All include the bottom safe inset. Keep the global focus scroll margin of ruler height plus 0.5rem. Test the final control and its outline above the ruler.
- **Flow.** Use a minimum block size and allow content to grow. Home includes ruler padding in the full viewport. About uses the remaining height, with a ruler-height interval before Experience. Experience reserves the final ruler via the following navigation in flow. Check the reservation at each new boundary and direct fragment. Support natural scrolling throughout long case studies. Desktop edge padding uses `--edge-space` (clamp(1.5rem, 4vh, 4rem)). Keep touch targets at least 44px and avoid stranded headings and cramped groups.
- **Home.** Stack below a 56rem content container. Bound the name at 25.5cqw up to 6.75rem and plates at 66.8cqw up to 21.5rem. Wider layouts use 46/54 columns. Limit the name by both 10cqw and 18.8% of usable height within 5.5–12.75rem. The separate plate width takes the smallest of 40cqw, max(22rem, 28cqw + 6rem) and max(20rem, 69% of usable height). Center the leaders with the plate. Keep label attachment and CTA reachability under test.
- **About.** Preserve the 342:217 mobile frame and cap the intermediate composition at 35.5rem from a 30rem container. At 56rem use centered 44/48 columns with space between. Fit the 12:13 frame within its column, 39cqw and a height-based width limit (69% of usable height with a 21rem floor). Keep the badge inside. Bound the title by 5.3cqw and 9.8% of usable height within 3–6.25rem. Body 1–1.75rem and education 0.9375–1.5rem can wrap independently.
- **Experience.** Stack up to 35rem wide below 56rem. Use a 1.25rem media gap, 2px divider and clamp(1.5rem, 7cqw, 2rem) padding on each side of the break. Preserve the two 0.9375rem summaries. Let the second frame scroll into view. Desktop uses minmax(0, 1fr) for copy and independent 25:9 frames limited by 50cqw, 63rem and 88% of usable height with a 25rem height-based floor. Center the grid within 15rem + 1.75 times frame width. Bound row padding to 1–3rem around 3.1% of usable height. Cap the section heading at 5.75rem, company names at 4rem and 3.5rem, roles at 1.875rem and summaries at 1.625rem.
- **Motion.** Each preview owns its controls, user pause and fallback. Both muted inline loops start together when Experience intersects the viewport and the document is visible, even if one entry is below the fold. Suspend both on exit or hidden document. Resume only eligible clips. Show a still and explicit play under reduced motion or blocked autoplay. Preserve keyboard and touch controls. Keep detail media off Home. Selection in Projects never controls Experience.

## Screen-by-screen instructions

1. **Home.** Show “PYTHON BACKEND DEVELOPER”, “Ankan” above “Maity.” with an orange dot, “I build APIs in Python and design the data models behind them.” and “See my work”. Position the exploded stack on the right and below the button on a phone. Label the four plates from top to bottom FastAPI, Pydantic, SQLAlchemy and PostgreSQL. Prefer the original transparent artwork. Keep the labels and leader lines aligned through resize.
2. **About.** Use the monochrome Howrah Bridge photograph with the Kolkata, India tag on the left or first on mobile. Match “From full stack to Python APIs.”, the two short paragraphs and the B.Tech in CSE and Diploma in CST rows. Preserve supplied education wording unless Ankan corrects it.
3. **Experience.** Show both employers with distinct case study entry points. Play both overviews independently under the shared visibility rule. Keep Wild By Nature content factual. Confirm role wording and dates against Ankan’s material before publishing.
4. **Cognizant case study.** Use the claim-routing video. Explain the training workflow with sample data. A claim at or below 100,000 needs adjuster approval. A claim above that amount goes to the manager after verification. Rejection returns to correction and resubmission. Never expose real claims or internal identifiers.
5. **Selected work.** On wide screens place the project selector on the left and a dark preview on the right. Start with Inventory API, then Task Management API and NexChat. On phones place “Project preview” and “Expand” below the list. Selection changes the media, caption and links together. A missing link is omitted. Never borrow the previous project’s video or invent a URL.
6. **Inventory API case study.** Use “Back to Projects”, stack labels, Source code, Live demo and Documentation when supplied. Show the same player and media URL as Selected work. Preserve The challenge, The decision and The result. The design illustrates zero stock with a positive price returning 201, and zero price returning 422 before a write. Check the actual endpoint path and examples before publishing claims.
7. **Skills.** Inspect the local SVG before embedding it. Its story follows a profile name edit, rejection of a single letter, correction, persistence and the updated React view. Supply an equivalent text description. If the SVG already includes navigation or headings, avoid duplicating them in the live shell. Preserve any embedded font license. At 56rem of available section width use two aligned groups, curved connectors and stacked panels. Below this threshold keep the eight roles next to their technologies and use vertical tracks, a compact request rail and a simplified name display. Keep the five stage labels on one line above the response. Reserve at least 44px for each playback control. Surface controls on hover, keyboard focus or touch. Use the shared ruler, usable height and safe areas. See [4A calibration](SKILLS_REVIEW.md).
8. **Contact and form.** Follow Ankan’s existing desktop and mobile references without creating replacement designs. Keep “Let’s talk.”, the Email me, LinkedIn and GitHub links, and the “Write a message.” panel. Use visible labels for Your name, Email address and Message. Use “Open email draft” in the existing button position and a labeled close button. Add a copy fallback. The visitor sends the email manually. Return focus on close and support Escape.

## Ruler and motion

- Order the six links as /Home, /About, /Experience, /Projects, /Skills and /Contact. Align a thin orange stem and square to the active label. Indicate the current location with weight and `aria-current`. Use hash navigation, observer updates and back/forward support. Avoid adding history entries just because the visitor scrolls.
- The supplied Inventory video measures 1440×960 and runs for 20 seconds. Preserve its 3:2 frame with contain sizing. For Inventory keep one player active, pause off-screen video and provide pause and replay controls. Retain playback position when expanding. Close the expanded view with Escape and restore focus.
- Under reduced motion, start with a poster and a play button. Keep navigation immediate and diagrams understandable without animation. Avoid loading every video on Home. Preserve the frame if playback fails and offer an accessible text explanation.
