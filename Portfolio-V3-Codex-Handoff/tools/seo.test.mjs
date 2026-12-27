import test from "node:test"
import assert from "node:assert/strict"
import { origin, presentation, published, structuredData, pageMetadata } from "../src/content/seo.ts"
import { hasPublicStudy, visible } from "../src/content/selectors.ts"
import { projects } from "../src/content/projects.ts"

const sample = published().find(item => !("role" in item))
test("canonical HTTPS identity and crawlable static routes agree", () => {
  const pages = [presentation(),...published().map(presentation)]
  assert.equal(origin,"https://techlead-ankan.in")
  for(const entry of [undefined,...published()]){
    const page = presentation(entry)
    assert.equal(new URL(page.url).origin,origin)
    assert.match(page.path,/^\/(?:[a-z0-9-]+\/)*$/)
    assert.equal(pageMetadata(entry).alternates.canonical,page.url)
    assert.equal(pageMetadata(entry).openGraph.url,page.url)
    assert.equal(pageMetadata(entry).twitter.images[0].url,page.image.url)
    assert.match(page.image.url,/^https:\/\/techlead-ankan\.in\/social\/[a-z0-9-]+\.png$/)
  }
  for(const k of ["url","title","description"])assert.equal(new Set(pages.map(row=>row[k])).size,pages.length)
})

test("future project automatic path, excluded drafts and slug protection", () => {
  const extra = {...sample,slug:"another-api",title:"New API"}
  assert.equal(presentation(extra).url,origin+"/projects/another-api/")
  assert.equal(hasPublicStudy({...extra,hidden:true}),false)
  assert.equal(hasPublicStudy({...extra,study:{...extra.study,published:false}}),false)
  assert.throws(()=>visible([...projects,extra,extra]))
  assert.throws(()=>visible([{...extra,slug:"../preview"}]))
})

test("safe JSON-LD preserves escaped editorial content", () => {
  const title = "Future </script><script>alert(1)</script>"
  const result = structuredData({...sample,title})
  assert(!result.includes("<"))
  const graph = JSON.parse(result)["@graph"]
  assert.equal(graph[3].name,title)
  assert.equal(graph[3].author["@id"],origin+"/#person")
})

test("page graph references actual identified nodes", () => {
  for(const entry of [undefined,...published()]){
    const data=JSON.parse(structuredData(entry))
    const ids=new Set(data["@graph"].map(node=>node["@id"]))
    assert.equal(data["@context"],"https://schema.org")
    assert.equal(data["@graph"][2]["@type"],entry?"WebPage":"ProfilePage")
    function verify(node){
      if(!node||typeof node!=="object")return
      if(node["@id"])assert(ids.has(node["@id"]))
      for(const nested of Object.values(node))verify(nested)
    }
    verify(data)
  }
})
test("profile identity and social dimensions use explicit public values", () => {
  for (const entry of [undefined, ...published()]) {
    const graph = JSON.parse(structuredData(entry))["@graph"]
    assert.deepEqual(graph[0].sameAs, [
      "https://www.linkedin.com/in/ankan-maity/",
      "https://github.com/Techlead-ANKAN",
    ])
    const preview = graph[2].primaryImageOfPage
    assert.equal(preview.url, preview.contentUrl)
    assert.equal(preview.url, presentation(entry).image.url)
    for (const [field, value] of [["width",1200], ["height",630]]) {
      assert.deepEqual(preview[field], { "@type": "QuantitativeValue", value, unitText: "px" })
    }
  }
})
