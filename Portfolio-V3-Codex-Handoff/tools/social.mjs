import { Buffer } from "node:buffer"
import sharp from "sharp"
import { mkdir } from "node:fs/promises"
import { brand, presentation, published } from "../src/content/seo.ts"
import { fullName, identity } from "../src/content/site.ts"

const escape = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
await mkdir("out/social", { recursive: true })
for (const entry of [undefined, ...published()]) {
  const { image } = presentation(entry)
  const label = entry && "stack" in entry
    ? entry.stack.slice(0, 4).join(" / ") || fullName
    : entry?.title ?? identity.profession
  const heading = entry ? entry.study.heading ?? entry.study.title : fullName
  const size = Math.min(116, 1510 / heading.length)
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#f4f5f3"/>
    <g font-family="Arial, sans-serif" fill="#181a1b">
      <rect x="76" y="84" width="16" height="16" fill="#ff5719"/>
      <text x="110" y="102" font-size="26" letter-spacing="3">${escape(brand.toUpperCase())}</text>
      <text x="70" y="312" font-size="${size}" font-weight="bold" letter-spacing="-1">${escape(heading.replace(/\.$/,""))}<tspan fill="#ff5719">.</tspan></text>
      <text x="76" y="389" font-size="${Math.min(38, 1460/label.length)}">${escape(label)}</text>
      <path d="M76 500H1124" stroke="#53595a"/>
      <path d="M76 500v26m20-26v12m20-12v12m20-12v12m20-12v12m20-12v26" stroke="#53595a"/>
      <circle cx="176" cy="500" r="9" fill="#ff5719"/>
      <text x="76" y="568" font-size="26">${escape(fullName)}</text>
      <text x="1124" y="568" text-anchor="end" font-size="26">${new URL(image.url).hostname}</text>
    </g></svg>`
  await sharp(Buffer.from(svg)).png().toFile("out"+new URL(image.url).pathname)
}
