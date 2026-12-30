import { existsSync, lstatSync, rmSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { experiences } from "../src/content/experience.ts"
import { projects } from "../src/content/projects.ts"
import { studyParams } from "../src/content/selectors.ts"

// Next emits a not-found document for the reserved empty-collection parameter.
// Remove only that generated directory so a static host returns its normal 404.
const out = fileURLToPath(new URL("../out/", import.meta.url))
for (const [segment, entries] of [["experience", experiences], ["projects", projects], ["blog", []]]) {
  if (studyParams(entries).length) continue
  const parent = path.join(out, segment)
  const reserved = path.join(parent, "__no-published-studies__")
  if (!existsSync(reserved)) continue
  for (const directory of [out, parent, reserved]) {
    const stat = lstatSync(directory)
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error("Unexpected static export directory: " + directory)
  }
  rmSync(reserved, { recursive: true })
  console.log("Removed generated empty-collection 404 for /" + segment)
}
