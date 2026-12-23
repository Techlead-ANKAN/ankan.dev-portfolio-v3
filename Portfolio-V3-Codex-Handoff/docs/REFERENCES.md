# Local design inventory

These are the 34 indexed reference files, including the two additional Wild By Nature videos. The Splash ZIP contains the React motion reference. Local copies with different names can be mapped by visual inspection. Ankan’s latest local Contact and Message Form references take priority over any older copies.

| Section | Expected files |
| --- | --- |
| Splash | `Splash-Screen/` · `Ankan-Splash-Intro.mp4`, `Ankan-Splash-Preview.html`, `Ankan-Splash-React.zip` |
| Home | `Home-Monitor.png`<br>`Home-Laptop.png`<br>`Home-Mobile.png` |
| About | `About-Monitor-2560x1440.png`<br>`About-Laptop-1440x900.png`<br>`About-Mobile-390x844.png` |
| Experience | `Experience-Monitor-2560x1440.png`<br>`Experience-Laptop-1440x900.png`<br>`Experience-Mobile-390x844.png`<br>`Experience-Cognizant-Motion.mp4`<br>`Experience-Wild-By-Nature-Motion.mp4` |
| Wild By Nature flow | `Wild-By-Nature-Mentor-Flow.mp4` |
| Cognizant detail | `Cognizant-Case-Study-Monitor-2560x1440.png`<br>`Cognizant-Case-Study-Laptop-1440x900.png`<br>`Cognizant-Case-Study-Mobile-390x1360.png`<br>`Cognizant-Claim-Routing.mp4` |
| Selected work | `Selected-Work-Monitor-2560x1440.png`<br>`Selected-Work-Laptop-1440x900.png`<br>`Selected-Work-Mobile-390x844.png`<br>`Inventory-API-Flow.mp4` |
| Inventory detail | `Inventory-API-Case-Study-Monitor-2560x1440.png`<br>`Inventory-API-Case-Study-Laptop-1440x900.png`<br>`Inventory-API-Case-Study-Mobile-390x1180.png` |
| Skills | `Skills-Monitor-2560x1440.png`<br>`Skills-Laptop-1440x900.png`<br>`Skills-Mobile-390x844.png`<br>`Skills-Flow.svg` |
| Contact | `Contact-Desktop-v2.png`<br>`Contact-Mobile.png` |
| Message form | `Message-Form-Desktop.png`<br>`Message-Form-Mobile.png` |

The four Skills references are under `Skillset Page/`. The PNGs show the successful response. The 20-second SVG includes the heading, ruler and licensed Inter fonts. Read the markup as data only. The live section reuses the site's shell and type with responsive SVG curves and HTML labels. The original asset and license remain unchanged. See [4A mapping and captures](SKILLS_REVIEW.md).

The Inventory detail PNGs and `Inventory-API-Flow.mp4` are under `Selected Work Page/Full Case Study Page/`. Both screens use one runtime file at `/media/Inventory-API-Flow.mp4`. Compare the 422 detail frame at 4 seconds and the 201 overview at 17.5 seconds. Check the 390×1180 full composition and scrolling at 390×844. The endpoint appears in the diagram but was not independently verified. See the [3B review](INVENTORY_API_REVIEW.md).

All four Contact inputs live under `Contact Page/`. The desktop PNGs are 2400×1440 and the phone PNGs are 1170×2532 (390×844 at 3×). Interpolate the laptop using the desktop composition. The standalone cable is absent. The local lossless WebP contains only the cable and shadow region from the desktop design. Keep the original PNGs private. The owner’s 4B instructions supersede the reply promise and the old draft workflow. See [Contact measurements](CONTACT_REVIEW.md).

## Check the folder

From the root of the extracted project, run the command below with Node.js. You can substitute an absolute path in quotes. The checker reads filenames and file sizes recursively, skips symlinks, and never modifies files.

```sh
node tools/check-references.mjs "../Reference"
```

- **MATCH** means a single case-insensitive filename and byte count match the saved inventory. This alone cannot establish visual identity.
- **CHANGED** means the local file size differs. Compare visually before choosing the latest version.
- **MULTIPLE** means several files share a name. Select the intended version without overwriting the others.
- **MISSING** may mean a renamed file or an unextracted archive. Look for equivalents by section. A missing later screen should not block Home.
- Exit 0 means all 34 names and sizes match. Exit 1 flags items for review. Exit 2 means the folder or a nested path could not be read.

For Home and About, also look for standalone artwork such as `Four-layer exploded software stack.png` and `Fogbound Howrah Bridge and River Boat.png`. These optional original assets sit outside the 34-file count. Compare them against the mockups before use.

## Inspection coverage

The handoff was informed by Home, About, Selected work, Inventory detail and the desktop message form, along with the Inventory video metadata and Skills SVG description. A partial file transfer limited inspection of the other views. Verify the local files against this list during implementation.

## Experience overview media

The two 25:9 overview videos live in `../Reference/Experience Page/`. Preserve the original names in `public/media/` and use matching WebP poster stems. The 2B.1 specification supersedes the earlier WildByNature aliases. Use `Experience-Cognizant-Motion.mp4` and `Experience-Wild-By-Nature-Motion.mp4` simultaneously. Use the separate `Cognizant-Claim-Routing.mp4` (1296×766, 21 seconds) only on the Cognizant study. Its production WebP comes from the 14.45s resubmission frame. The mobile guide is vertical, so the narrow layout follows the same clock with live HTML and SVG. Keep `Wild-By-Nature-Mentor-Flow.mp4` private. The mentor profile lookup does not demonstrate migration, payment or admin flows. Before publishing a Wild By Nature detail, review the existing architecture description against the mentor demo. Keep the approved professional text intact.
