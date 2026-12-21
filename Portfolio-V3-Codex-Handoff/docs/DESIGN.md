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

## Screen-by-screen instructions

1. **Home.** Show “PYTHON BACKEND DEVELOPER”, “Ankan” above “Maity.” with an orange dot, “I build APIs in Python and design the data models behind them.” and “See my work”. Position the exploded stack on the right and below the button on a phone. Label the four plates from top to bottom FastAPI, Pydantic, SQLAlchemy and PostgreSQL. Prefer the original transparent artwork. Keep the labels and leader lines aligned through resize.
2. **About.** Use the monochrome Howrah Bridge photograph with the Kolkata, India tag on the left or first on mobile. Match “From full stack to Python APIs.”, the two short paragraphs and the B.Tech in CSE and Diploma in CST rows. Preserve supplied education wording unless Ankan corrects it.
3. **Experience.** Implement the local Experience references with a selectable company and a distinct case study link. Use Cognizant’s overview video in the preview. Keep Wild By Nature content factual. Confirm role wording and dates against Ankan’s material before publishing.
4. **Cognizant case study.** Use the claim-routing video. Explain the training workflow with sample data. A claim at or below 100,000 needs adjuster approval. A claim above that amount goes to the manager after verification. Rejection returns to correction and resubmission. Never expose real claims or internal identifiers.
5. **Selected work.** On wide screens place the project selector on the left and a dark preview on the right. Start with Inventory API, then Task Management API and NexChat. On phones place “Project preview” and “Expand” below the list. Selection changes the media, caption and links together. A missing link is omitted. Never borrow the previous project’s video or invent a URL.
6. **Inventory API case study.** Use “Back to Projects”, stack labels, Source code, Live demo and Documentation when supplied. Show the same player and media URL as Selected work. Preserve The challenge, The decision and The result. The design illustrates zero stock with a positive price returning 201, and zero price returning 422 before a write. Check the actual endpoint path and examples before publishing claims.
7. **Skills.** Inspect the local SVG before embedding it. Its story follows a profile name edit, rejection of a single letter, correction, persistence and the updated React view. Supply an equivalent text description. If the SVG already includes navigation or headings, avoid duplicating them in the live shell. Preserve any embedded font license.
8. **Contact and form.** Follow Ankan’s existing desktop and mobile references without creating replacement designs. Keep “Let’s talk.”, the Email me, LinkedIn and GitHub links, and the “Write a message.” panel. Use visible labels for Your name, Email address and Message. Use “Open email draft” in the existing button position and a labeled close button. Add a copy fallback. The visitor sends the email manually. Return focus on close and support Escape.

## Ruler and motion

- Order the six links as /Home, /About, /Experience, /Projects, /Skills and /Contact. Align a thin orange stem and square to the active label. Indicate the current location with weight and `aria-current`. Use hash navigation, observer updates and back/forward support. Avoid adding history entries just because the visitor scrolls.
- The supplied Inventory video measures 1440×960 and runs for 20 seconds. Preserve its 3:2 frame with contain sizing. Keep one player active, pause off-screen video and provide pause and replay controls. Retain playback position when expanding. Close the expanded view with Escape and restore focus.
- Under reduced motion, start with a poster and a play button. Keep navigation immediate and diagrams understandable without animation. Avoid loading every video on Home. Preserve the frame if playback fails and offer an accessible text explanation.
