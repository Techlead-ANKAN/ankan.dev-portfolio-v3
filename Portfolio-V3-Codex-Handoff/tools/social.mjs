import assert from "node:assert/strict"
import { readdir } from "node:fs/promises"
import sharp from "sharp"
import { presentation, published } from "../src/content/seo.ts"

// Catch omitted or stale static route assets before a hosting adapter packages the site.
const cards = [undefined, ...published()].map(entry => presentation(entry).image)
const expected = cards.map(image => new URL(image.url).pathname.split("/").pop())
assert.deepEqual((await readdir("out/social")).filter(file => file.endsWith(".png")).sort(), expected.sort())
for (const card of cards) {
  const image = await sharp("out" + new URL(card.url).pathname).metadata()
  assert.equal(image.format, "png")
  assert.equal(image.width, card.width)
  assert.equal(image.height, card.height)
}
