import { test } from "node:test"
import assert from "node:assert/strict"
import { contact, emailLink } from "../src/content/contact.ts"
import { skills } from "../src/content/skills.ts"
import { site } from "../src/content/site.ts"
import { home } from "../src/content/home.ts"
import { about } from "../src/content/about.ts"
import { projects, work } from "../src/content/projects.ts"
import { experiences } from "../src/content/experience.ts"
import { visible, projectOptions, selectedProject, publicLinks, draftURL, studyParams, studyMedia, requiresManager } from "../src/content/selectors.ts"
import { auditContent, configuration } from "./check-content.mjs"
import { hasPublicStudy, localMediaPath, staticStudyParams } from "../src/content/selectors.ts"
import { identity, fullName } from "../src/content/site.ts"

function unique(list) {
  assert.ok(list.every(value => value.trim().length > 0))
  assert.equal(new Set(list).size, list.length)
}

test("navigation and CTA resolve to sections", () => {
  const ids = site.navigation.map(row => row.id)
  unique(ids)
  const known = ["home","about","experience","projects","skills","contact", ...site.customSections.map(s => s.id)]
  unique(known)
  assert.ok(ids.every(id => known.includes(id)))
  if (home.action.href.startsWith("/#")) assert.ok(ids.includes(home.action.href.slice(2)))
  assert.ok(about.heading.trim())
})

test("social handles need only a label and HTTPS URL", () => {
  const extra = { label: "Community", url: "https://example.org/profile" }
  const links = publicLinks([...contact.socials, extra])
  assert.equal(links.length, contact.socials.length + 1)
  assert.deepEqual(links.at(-1), extra)
  unique(contact.socials.map(s => s.url))
  assert.deepEqual(publicLinks([{ label: "Empty", url: "" }, { label: "Bad", url: "javascript:void(0)" }]), [])
})

test("skill names and groups can grow independently of the SVG", () => {
  unique(skills.groups.map(g => g.title))
  skills.groups.forEach(group => unique(group.items))
  const copy = structuredClone(skills)
  copy.groups.push({title: "Sample group", items: ["Sample skill"]})
  copy.groups.at(-1).items.push("Another skill")
  assert.equal(copy.groups.at(-1).items.length, 2)
  assert.deepEqual(copy.flow, skills.flow)
})

test("an experience can be added with or without a study", () => {
  const sample = {slug: "temporary-example", title: "Example", role: "Developer", summary: "Test"}
  const rows = [...experiences, sample]
  assert.equal(visible(rows).length, visible(experiences).length + 1)
  assert.deepEqual(studyParams(rows), studyParams(experiences))
  sample.study = { title: "Details", intro: "Test", sections: [] }
  assert.deepEqual(studyParams(rows), studyParams(experiences))
  sample.study.published = true
  sample.study.sections.push({title:"Background", text:"Context"})
  assert.deepEqual(studyParams(rows), studyParams(experiences))
  sample.study.media = { src: "/media/example.mp4", description: "Example" }
  assert.equal(studyParams(rows).at(-1).slug, sample.slug)
  sample.hidden = true
  assert.deepEqual(studyParams(rows), studyParams(experiences))
})

test("projects keep stable unique slugs and filter missing links", () => {
  const active = visible(projects)
  if (active.length) assert.ok(active.some(p => p.slug === work.defaultSlug))
  for (const p of [...projects, ...experiences]) {
    const configured = (p.links || []).filter(link => link.url.trim())
    assert.equal(publicLinks(configured).length, configured.length)
  }
  const entry = { slug: "example" }
  assert.throws(() => visible([entry,entry]), /repeated slug/)
  assert.equal(visible([...projects, {slug:"temporary-project",title:"Sample",summary:"Test",stack:[]}]).length,active.length+1)
})

test("case studies inherit the preview unless explicitly overridden", () => {
  const inventory = projects.find(p => p.slug === "inventory-api")
  if (inventory?.study) {
    assert.ok(inventory.preview?.src)
    assert.equal(studyMedia(inventory).src, inventory.preview.src)
  }
  const detail = {src: "/detail.mp4"}
  assert.equal(studyMedia({preview:{src:"/overview.mp4"},study:{media:detail}}),detail)
})

test("an empty contact email never starts a draft and special characters survive", () => {
  unique(contact.form.fields.map(f => f.id))
  assert.equal(draftURL("", "Test", "Test"), null)
  const body = "Ankan & team + #1\nA second line"
  const url = new URL(draftURL("test@example.org", "Work", body))
  assert.equal(url.protocol, "mailto:")
  assert.equal(url.searchParams.get("body"), body)
  if (contact.email) assert.ok(draftURL(contact.email,contact.form.subject,body))
})

test("only complete published experience studies generate routes", () => {
  assert.deepEqual(studyParams(experiences), [{ slug: "cognizant" }, { slug: "wild-by-nature" }])
  for (const modify of [
    entry => { entry.hidden = true },
    entry => { entry.study.published = false },
    entry => { delete entry.study.published },
    entry => { entry.study.sections[0].text = " " },
    entry => { entry.study.title = "" },
    entry => { entry.study.heading = " " },
    entry => { entry.study.sections[0].caption = "" },
    entry => { entry.study.media.src = "" },
  ]) {
    for (const original of experiences) {
      const entry = structuredClone(original)
      modify(entry)
      assert.deepEqual(studyParams([entry]), [])
    }
  }
})

test("the exact claim limit is inclusive and the next rupee requires manager approval", () => {
  const { flow, sections } = experiences[0].study
  assert.equal(requiresManager(flow, 100000), false)
  assert.equal(requiresManager(flow, 100001), true)
  assert.equal(requiresManager(flow, flow.example), true)
  assert.match(sections[0].caption, /up to ₹1,00,000\. Larger claims also need a manager/)
  assert.match(sections[1].caption, /manager returns.*adjuster corrects and resubmits/)
})

test("visible project order, request, configured default, first and empty fallbacks", () => {
  const [inventory, task, chat] = projects
  const added = { ...task, slug: "extra" }
  const items = projectOptions([chat, added, inventory, { ...task, hidden: true }])
  assert.deepEqual(items.map(item => item.slug), [chat.slug, added.slug, inventory.slug])
  assert.equal(selectedProject(items, added.slug, inventory.slug), items[1])
  for (const slug of [null, "unknown", task.slug]) {
    assert.equal(selectedProject(items, slug, inventory.slug), items[2])
    assert.equal(selectedProject(items, slug, task.slug), items[0])
  }
  assert.equal(selectedProject(projectOptions([]), "unknown", work.defaultSlug), undefined)
  assert.ok(items.every(item => !("study" in item)))
  assert.deepEqual(studyParams(projects), [{ slug: "inventory-api" }])
})

test("each project destination is independent and only verified HTTPS shapes survive", () => {
  const links = ["Source code", "Live demo", "Documentation"].map((label, i) =>
    ({ label, url: "https://example.org/" + i }))
  const invalid = ["", " ", "/local", "http://example.org", "javascript:void(0)", "https://x:y@example.org"]
    .map(url => ({ label: "Invalid", url }))
  for (let mask = 0; mask < 8; mask++) {
    const enabled = links.filter((_, i) => mask & (1 << i))
    const [row] = projectOptions([{ ...projects[0], links: [...invalid, ...enabled] }])
    assert.deepEqual(row.links, enabled)
  }
})

test("project study publication keeps routes, overview actions and inherited media in sync", () => {
  const inventory = projects.find(item => item.slug === "inventory-api")
  assert.equal(studyMedia(inventory), inventory.preview)
  assert.equal(inventory.study.published, true)
  assert.deepEqual(projectOptions(projects).map(item => item.studyPath),
    ["/projects/inventory-api/", undefined, undefined])
  for (const change of [
    item => { item.hidden = true },
    item => { delete item.study },
    item => { item.study.published = false },
    item => { item.study.title = "" },
    item => { item.study.intro = " " },
    item => { item.study.sections = [] },
    item => { item.study.sections[0].text = "" },
    item => { item.preview.description = "" },
    item => { delete item.preview },
  ]) {
    const item = structuredClone(inventory)
    change(item)
    assert.deepEqual(studyParams([item]), [])
    assert.equal(projectOptions([item])[0]?.studyPath, undefined)
  }
  const renamed = { ...inventory, slug: "another-example" }
  assert.deepEqual(studyParams([renamed]), [{ slug: renamed.slug }])
  assert.equal(projectOptions([renamed])[0].studyPath, "/projects/another-example/")
})

test("the illustrated stack has named roles and timed signals for every published row", () => {
  assert.deepEqual(skills.groups.map(group => group.panel), ["backend", "frontend"])
  assert.equal(skills.flow.stages.length, 5)
  for (const name of skills.groups.flatMap(group => group.items)) {
    const { role, pulses } = skills.signals[name]
    assert.ok(role.trim() && pulses.length)
    for (const [start, end] of pulses) assert.ok(0 <= start && start < end && end <= skills.flow.duration)
  }
})

test("storage signals only occur on the retry and the UI receives both responses", () => {
  const [first, rejected, retry, success] = skills.flow.bridge
  assert.equal(rejected[2], "return")
  assert.equal(success[2], "return")
  assert.ok(first[1] < rejected[0] && rejected[1] < retry[0] && retry[1] < success[0])
  for (const name of ["Python", "SQLAlchemy", "PostgreSQL"]) {
    assert.ok(skills.signals[name].pulses.every(([start, end]) => retry[1] < start && end < success[0]))
  }
  assert.equal(skills.signals.React.pulses.filter(pulse => pulse[2] === "return").length, 2)
})

test("public contact links are usable and independent of form field values", () => {
  assert.ok(contact.email)
  assert.equal(emailLink(contact.email), "mailto:" + contact.email)
  assert.deepEqual(publicLinks(contact.socials).map(link => link.label), ["LinkedIn", "GitHub"])
  for (const value of ["", "invalid", "a@example.com?subject=oops", "a@example.com\nbcc:other"]) {
    assert.equal(emailLink(value), null)
  }
})

test("the contact UI defines required labelled fields and an honest unavailable message", () => {
  const { fields, unavailable, alternative } = contact.form
  assert.deepEqual(fields.map(f => [f.kind, f.autoComplete]), [
    ["text", "name"], ["email", "email"], ["textarea", undefined],
  ])
  unique(fields.map(field => field.label))
  assert.ok(fields.every(field => field.required))
  assert.match(unavailable, /unavailable/i)
  assert.ok(alternative.trim())
})

test("message limits and field names match the three visitor inputs", () => {
  assert.deepEqual(contact.form.fields.map(f => [f.id, f.maxLength]), [
    ["name", 100], ["email", 254], ["message", 5000],
  ])
  assert.ok(contact.form.fields.every(f => f.missing.trim()))
  assert.match(contact.form.privacy, /contact details to reply/)
  assert.doesNotMatch(contact.form.privacy + contact.form.feedback.success, /Web3Forms/i)
  assert.match(contact.form.noScript, /JavaScript/)
})

test("shared identity drives public name, title, location and sender", () => {
  assert.equal(fullName, identity.nameLines.join(" "))
  assert.equal(home.nameLines.join(" "), fullName + ".")
  assert.equal(home.eyebrow, identity.profession)
  assert.equal(about.location, identity.location)
  assert.equal(contact.eyebrow, fullName + " / " + identity.location)
  assert.equal(contact.form.sender, fullName + " Portfolio")
})

test("media and public destinations reject unsafe or malformed paths", () => {
  for (const src of ["", "//other.test/a.mp4", "/media/../private.mp4", "/media/%2e%2e/private.mp4",
    "/media/a%5cb.mp4", "/media/a.mp4?token=abc", "javascript:void(0)", "/media/%00.mp4"]) {
    assert.equal(localMediaPath(src), false)
    const project = { ...projects[0], preview: { src, description: "Test" } }
    assert.equal(projectOptions([project])[0].preview, undefined)
    assert.equal(hasPublicStudy(project), false)
  }
  assert.equal(localMediaPath("/media/example%20video.mp4"), true)
  assert.deepEqual(publicLinks(["https:example.org", "https://user@example.org", "https://example.org/\n",
    "https://example.org\\other"].map(url => ({ label: "Test", url }))), [])
})

test("incomplete study fields and optional omissions cannot manufacture a route", () => {
  for (const field of ["title", "intro", "sections"]) {
    const entry = structuredClone(projects[0])
    delete entry.study[field]
    assert.equal(hasPublicStudy(entry), false)
    assert.deepEqual(studyParams([entry]), [])
  }
  const noPreview = { slug: "text-only", title: "Text", summary: "Text", stack: [] }
  assert.equal(projectOptions([noPreview])[0].preview, undefined)
  assert.deepEqual(studyParams([]), [])
  assert.deepEqual(staticStudyParams([]), [{ slug: "__no-published-studies__" }])
  assert.deepEqual(staticStudyParams(projects), studyParams(projects))
  for (const slug of ["", "Bad", "a/b", "../draft", "a--b", "a b"]) {
    assert.throws(() => visible([{ slug }]), /Invalid or repeated slug/)
  }
})

function editableConfig() {
  return JSON.parse(JSON.stringify(configuration))
}

test("the content audit accepts a complete configuration, additions and reorderings", () => {
  const config = editableConfig()
  assert.deepEqual(auditContent(config), { errors: [], warnings: [] })
  config.site.navigation.reverse()
  config.site.customSections.push({ id: "awards", title: "Awards", paragraphs: ["Example"] })
  config.site.navigation.push({ id: "awards", label: "/Awards" })
  config.home.action.href = "/#awards"
  config.experiences.unshift({ slug: "sample-role", title: "Sample", role: "Developer", summary: "Example" })
  config.projects.reverse()
  assert.deepEqual(auditContent(config), { errors: [], warnings: [] })
})

test("integrity diagnostics identify duplicate IDs, broken destinations, missing fields and media", () => {
  const config = editableConfig()
  config.site.navigation.push({ id: "home", label: "/Duplicate" }, { id: "missing", label: "/Missing" })
  config.home.action.href = "/#absent"
  config.experiences[0].role = ""
  config.projects.push({ ...config.projects[0] })
  config.projects[1].stack = undefined
  const { errors } = auditContent(config, () => false)
  for (const pattern of [/navigation IDs contains duplicates/, /Unknown navigation section/, /home.action.href/,
    /experiences.cognizant.role/, /repeated slug/, /stack requires an array/, /file is missing/]) {
    assert.ok(errors.some(error => pattern.test(error)), pattern.toString())
  }
})

test("empty collections and unavailable defaults are handled without fabricated entries", () => {
  const config = editableConfig()
  config.work.defaultSlug = "missing"
  config.contact.email = "invalid"
  config.contact.socials = [{ label: "Unsafe", url: "javascript:void(0)" }]
  const result = auditContent(config)
  assert.deepEqual(result.errors, [])
  assert.equal(result.warnings.length, 3)
  config.projects = []
  config.experiences = []
  config.about.education = []
  config.skills.groups = []
  config.contact.socials = []
  config.contact.email = ""
  assert.deepEqual(auditContent(config), { errors: [], warnings: [] })
})
