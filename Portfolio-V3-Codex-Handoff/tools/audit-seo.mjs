/* global DOMParser, document, fetch */
import assert from "node:assert/strict"
import { readFile, writeFile, readdir } from "node:fs/promises"
import http from "node:http"
import sirv from "sirv"
import { chromium } from "@playwright/test"
import sharp from "sharp"
import { origin, published, presentation } from "../src/content/seo.ts"
import { fullName } from "../src/content/site.ts"

assert.equal(origin, "https://techlead-ankan.in")
const studies = published()
const pages = [presentation(), ...studies.map(presentation)]
const local = http.createServer(sirv("out"))
await new Promise(resolve => local.listen(0, "127.0.0.1", resolve))
const browser = await chromium.launch()
const evidence = []
try {
  const base = "http://127.0.0.1:" + local.address().port
  const page = await browser.newPage({ javaScriptEnabled: false })
  const xml = await readFile("out/sitemap.xml", "utf8")
  const urls = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, "application/xml")
    if (doc.querySelector("parsererror") || doc.documentElement.namespaceURI !== "http://www.sitemaps.org/schemas/sitemap/0.9") throw Error("Invalid sitemap")
    return Array.from(doc.querySelectorAll("loc"), el => el.textContent)
  }, xml)
  const blog = JSON.parse(await readFile(".blog-cache/articles.json", "utf8"))
  const paths = ["/blog/", ...blog.posts.map(p => "/blog/" + p.slug + "/")]
  const indexable = !blog.review && blog.posts.length > 0
  assert.deepEqual(urls, [...pages.map(p => p.url), ...(indexable ? paths.map(path => origin + path) : [])])
  const robots = await readFile("out/robots.txt", "utf8")
  assert(robots.includes("User-Agent: *\nAllow: /") && robots.includes("Sitemap: "+origin+"/sitemap.xml"))
  const links = new Set(["/robots.txt","/sitemap.xml","/favicon.ico"])
  const icon = await readFile("out/favicon.ico")
  assert.equal(icon.readUInt16LE(2), 1)
  assert.equal(icon[6], 64)
  assert.equal(icon[7], 64)
  const sets = ["title","description","url"].map(() => new Set())
  for (const expected of pages) {
    const response = await page.goto(base + expected.path)
    assert.equal(response.status(), 200)
    const row = await page.evaluate(() => {
      const attr = (s,k) => document.querySelector(s)?.getAttribute(k)
      const meta = k => attr(`meta[name="${k}"],meta[property="${k}"]`,"content")
      return {
        title: document.title, description: meta("description"), url: attr('link[rel=canonical]',"href"),
        canonicalCount: document.querySelectorAll('link[rel=canonical]').length,
        lang: document.documentElement.lang, robots: meta("robots"), h1: document.querySelectorAll("h1").length,
        text: document.querySelector("main").textContent.replace(/\s+/g," ").trim(),
        links: Array.from(document.links,a=>a.getAttribute("href")),
        graph: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)["@graph"],
        tags: Object.fromEntries(["og:url","og:image","og:title","og:description","twitter:image","twitter:title","twitter:description","twitter:card"].map(k=>[k,meta(k)])),
      }
    })
    assert.equal(row.lang,"en")
    assert.equal(await page.locator('link[rel="icon"]').getAttribute("href"), origin+"/favicon.ico")
    assert.match(await page.locator('meta[name="viewport"]').getAttribute("content"), /width=device-width/)
    assert.equal(await page.locator('img:not([alt])').count(), 0)
    if (expected.path === "/") assert(row.description.length <= 130)
    const primary = row.graph[2].primaryImageOfPage
    assert.equal(primary.url, expected.image.url)
    for (const dim of ["width","height"]) {
      assert.deepEqual(primary[dim], {"@type":"QuantitativeValue", value:expected.image[dim], unitText:"px"})
    }
    assert.equal(row.h1,1)
    assert.equal(row.canonicalCount,1)
    assert.equal(row.robots,"index, follow")
    for(const [i,key] of ["title","description","url"].entries()){
      assert.equal(row[key],expected[key])
      assert(row[key].trim() && !sets[i].has(row[key]),key)
      sets[i].add(row[key])
    }
    assert.equal(row.tags["og:url"],origin+expected.path)
    assert.equal(row.tags["twitter:card"],"summary_large_image")
    for(const network of ["og","twitter"]){
      for(const field of ["title","description"]) assert.equal(row.tags[network+":"+field],row[field])
      assert.equal(row.tags[network+":image"],expected.image.url)
    }
    assert.equal(new URL(expected.image.url).origin, origin)
    const file = new URL(expected.image.url).pathname
    const info = await sharp("out"+file).metadata()
    assert.equal(info.width,1200)
    assert.equal(info.height,630)
    links.add(file)
    assert(!/localhost|vercel\.app|127\.0\.0\.1|__no-published-studies__/.test(JSON.stringify([row.tags,row.graph,urls])))
    const ids = new Set(row.graph.map(n=>n["@id"]))
    assert.equal(ids.size,row.graph.length)
    for(const id of ids) assert(id.startsWith(origin+"/"))
    for(const node of row.graph){
      if(node.author) assert.equal(node.author["@id"],origin+"/#person")
      if(node.associatedMedia) {
        const media = new URL(node.associatedMedia.contentUrl)
        assert.equal(media.origin,origin)
        links.add(media.pathname)
      }
    }
    assert.equal(row.graph[0].name,fullName)
    assert.equal(row.graph[2].url,row.url)
    assert.equal(row.graph[2].description,row.description)
    const item = studies.find(item => presentation(item).url === row.url)
    const study = item?.study
    const heading = study ? (study.heading ?? study.title) : fullName.replace(" ","")
    assert(row.text.includes(heading.replace(/\.$/,"")),heading)
    if (item) assert(row.text.includes(("role" in item ? item.summary : item.study.intro).replace(/\s+/g," ").trim()))
    else {
      for (const section of ["about","experience","projects","skills","contact"]) {
        assert((await page.locator("#"+section).innerText()).trim().length > 5)
      }
    }
    for(const href of row.links.filter(h=>h.startsWith("/")||h.startsWith("#"))){
      const target=new URL(href,row.url)
      assert.equal(target.origin,origin)
      links.add(target.pathname)
      if(target.hash) assert(await page.evaluate(id=>Boolean(document.getElementById(id)),target.hash.slice(1)) || target.pathname!==expected.path)
    }
    if(expected.path==="/"){
      for(const study of pages.slice(1)) assert(row.links.includes(study.path),study.path)
      for(const profile of row.graph[0].sameAs) assert(row.links.includes(profile))
    }
    evidence.push(row)
  }
  for (const row of evidence) {
    for (const href of row.links.filter(h => h.startsWith("/"))) {
      const target = new URL(href,row.url)
      if (target.hash && target.pathname === "/") {
        assert(await page.evaluate(async id => {
          const doc = new DOMParser().parseFromString(await (await fetch("/")).text(), "text/html")
          return Boolean(doc.getElementById(id))
        }, target.hash.slice(1)), href)
      }
    }
  }
  for (const [i, path] of paths.entries()) {
    const post = blog.posts[i - 1]
    assert.equal((await page.goto(base + path)).status(), 200)
    assert.equal(await page.locator("h1").count(), 1)
    assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), origin + path)
    const meta = name => page.locator('meta[name="' + name + '"],meta[property="' + name + '"]').getAttribute("content")
    assert.equal(await meta("robots"), indexable ? "index, follow" : "noindex, follow")
    assert.equal(await meta("og:url"), origin + path)
    assert.equal(await meta("og:type"), post ? "article" : "website")
    assert.equal(await meta("twitter:card"), "summary_large_image")
    const image = new URL(await meta("og:image"))
    assert.equal(image.origin, origin)
    assert.equal(await meta("twitter:image"), image.href)
    assert(await meta("og:image:alt"))
    links.add(image.pathname)
    for (const tag of ["og", "twitter"]) {
      assert.equal(await meta(tag + ":title"), await page.title())
      assert.equal(await meta(tag + ":description"), await meta("description"))
    }
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())["@graph"]
    const node = graph.at(-1)
    assert.equal(node.url, origin + path)
    assert.equal(node.author.name, fullName)
    if (post) {
      assert.equal(node["@type"], "BlogPosting")
      assert.equal(node.headline, post.title)
      assert.equal(node.mainEntityOfPage, node.url)
      assert.equal(node.image, image.href)
      assert.equal(node.datePublished, post.publishedAt)
      assert.equal(node.dateModified, post.updatedAt)
      if (post.media.type === "pdf") links.add(post.media.src)
    } else {
      assert.equal(node["@type"], "Blog")
      assert.deepEqual(await page.locator("main h2 a").evaluateAll(nodes => nodes.map(a => a.getAttribute("href"))), paths.slice(1))
    }
  }
  console.log(paths.length, "blog pages passed")
  for(const path of links) assert.equal((await fetch(base+path)).status,200,path)
  for(const area of ["experience","projects","blog"]) {
    for(const suffix of ["","index.txt"]) assert.equal((await fetch(base+"/"+area+"/__no-published-studies__/"+suffix)).status,404)
  }
  assert(!(await readdir("out",{recursive:true})).some(path=>path.includes("__no-published-studies__")))
  assert.match(await readFile("out/404.html","utf8"),/name="robots" content="noindex"/)
  if(process.argv[2]) await writeFile(process.argv[2],JSON.stringify(evidence,null,2))
  console.log(evidence.length,"static pages passed",links.size,"internal targets passed")
} finally {
  await browser.close()
  local.close()
}
