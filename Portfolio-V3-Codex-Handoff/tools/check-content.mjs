import { existsSync, statSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"
import { site, identity } from "../src/content/site.ts"
import { home } from "../src/content/home.ts"
import { about } from "../src/content/about.ts"
import { experiences } from "../src/content/experience.ts"
import { projects, work } from "../src/content/projects.ts"
import { skills } from "../src/content/skills.ts"
import { contact, emailLink } from "../src/content/contact.ts"
import { hasPublicStudy, localMediaPath, nonblank, publicLinks, usableMedia, visible } from "../src/content/selectors.ts"

export const configuration = { site, identity, home, about, experiences, projects, work, skills, contact }

// The same audit accepts isolated configurations for tests. It reports field
// locations instead of printing personal content or environment variables.
export function auditContent(config, assetExists) {
  const errors = [], warnings = []
  const { site, identity, home, about, experiences, projects, work, skills, contact } = config
  function requireText(value, field) {
    if (!nonblank(value)) errors.push(field + " requires nonblank text")
  }
  function unique(values, field) {
    if (new Set(values).size !== values.length) errors.push(field + " contains duplicates")
  }
  function asset(value, field) {
    if (!localMediaPath(value)) errors.push(field + " must use a safe /media/ path")
    else if (assetExists && !assetExists(value)) errors.push(field + " file is missing from public/media")
  }
  function media(value, field) {
    if (!value) return
    if (!usableMedia(value)) errors.push(field + " requires a local source, description and safe optional poster")
    else {
      asset(value.src, field + ".src")
      asset(value.poster ?? value.src.replace(/\.mp4$/i, ".webp"), field + ".poster")
      if (!/\.mp4$/i.test(value.src)) errors.push(field + ".src must be an MP4")
    }
  }
  function links(values, field) {
    const actual = publicLinks(values)
    if (actual.length !== (values ?? []).filter(link => nonblank(link.url)).length) {
      warnings.push(field + " contains an invalid link that will be omitted")
    }
    unique(actual.map(link => link.label), field + " labels")
    unique(actual.map(link => link.url), field + " URLs")
  }

  const builtins = ["home", "about", "experience", "projects", "skills", "contact"]
  const ids = site.navigation.map(item => item.id)
  const custom = site.customSections.map(item => item.id)
  unique(ids, "site.navigation IDs")
  unique([...builtins, ...custom], "section IDs")
  for (const id of builtins) if (!ids.includes(id)) errors.push("site.navigation is missing " + id)
  for (const item of site.navigation) {
    requireText(item.label, "site.navigation label")
    if (!builtins.includes(item.id) && !custom.includes(item.id)) errors.push("Unknown navigation section: " + item.id)
  }
  for (const item of site.customSections) {
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(item.id) ||
        ["main", "splash", "section-links", "project-panel"].includes(item.id)) {
      errors.push("Invalid custom section ID: " + item.id)
    }
    requireText(item.title, "custom section title")
    item.paragraphs.forEach((text, i) => requireText(text, "custom section paragraph " + i))
  }
  if (!(home.action.href.startsWith("/#") && ids.includes(home.action.href.slice(2))) &&
      !publicLinks([home.action && { label: home.action.label, url: home.action.href }]).length) {
    errors.push("home.action.href requires a configured /#section or HTTPS URL")
  }
  for (const [field, value] of Object.entries({
    "site.title": site.title, "site.description": site.description, "identity.profession": identity.profession,
    "identity.location": identity.location, "home.intro": home.intro, "home.action.label": home.action.label,
    "about.heading": about.heading, "about.photo.alt": about.photo.alt, "home.artwork.alt": home.artwork.alt,
    "work.title": work.title, "skills.heading": skills.heading, "contact.title": contact.title,
  })) requireText(value, field)
  if (!identity.nameLines.length) errors.push("identity.nameLines requires a name")
  identity.nameLines.forEach(value => requireText(value, "identity.nameLines"))
  if (home.layers.length !== 4) errors.push("home.layers requires four labels for the four illustrated plates")
  home.layers.forEach(value => requireText(value, "home.layers"))
  asset(home.artwork.src, "home.artwork.src")
  if (about.photo.available) asset(about.photo.src, "about.photo.src")
  asset(contact.cable, "contact.cable")
  about.paragraphs.forEach(value => requireText(value, "about.paragraphs"))
  for (const row of about.education) {
    requireText(row.award, "education.award")
    requireText(row.school, "education.school")
  }
  for (const [collection, entries] of [["experiences", experiences], ["projects", projects]]) {
    try { visible(entries) } catch (error) { errors.push(collection + ": " + error.message) }
    for (const entry of entries.filter(entry => !entry.hidden)) {
      const field = collection + "." + entry.slug
      requireText(entry.title, field + ".title")
      requireText(entry.summary, field + ".summary")
      if (collection === "experiences") requireText(entry.role, field + ".role")
      else if (!Array.isArray(entry.stack)) errors.push(field + ".stack requires an array")
      else {
        entry.stack.forEach(value => requireText(value, field + ".stack"))
        unique(entry.stack, field + ".stack")
      }
      links(entry.links, field + ".links")
      media(entry.preview, field + ".preview")
      if (entry.study && entry.study.published !== false) {
        if (!hasPublicStudy(entry)) warnings.push(field + ".study is incomplete or unpublished and will have no route")
        if (hasPublicStudy(entry)) media(entry.study.media, field + ".study.media")
        if (entry.study.media?.aspectRatio && !/^\d+(?:\.\d+)?\s*\/\s*[1-9]\d*(?:\.\d+)?$/.test(entry.study.media.aspectRatio)) {
          errors.push(field + ".study.media.aspectRatio requires a positive ratio such as 5 / 3")
        }
      }
    }
  }
  if (projects.some(entry => !entry.hidden) && !projects.some(entry => !entry.hidden && entry.slug === work.defaultSlug)) {
    warnings.push("work.defaultSlug is unavailable. The first visible project will be selected.")
  }
  unique(skills.groups.map(group => group.title), "skills group titles")
  unique(skills.groups.filter(group => group.panel).map(group => group.panel), "skills panels")
  for (const group of skills.groups) {
    requireText(group.title, "skills group title")
    unique(group.items, "skills group items")
    group.items.forEach(item => requireText(item, "skills group item"))
  }
  if (skills.flow.stages.length !== 5) errors.push("skills.flow.stages requires the five workflow stages")
  links(contact.socials, "contact.socials")
  if (contact.email && !emailLink(contact.email)) warnings.push("contact.email is invalid and will be unavailable")
  const fields = contact.form.fields
  unique(fields.map(field => field.id), "contact form IDs")
  for (const [id, kind] of [["name", "text"], ["email", "email"], ["message", "textarea"]]) {
    const field = fields.find(field => field.id === id)
    if (!field || field.kind !== kind || !field.required || !Number.isInteger(field.maxLength) || field.maxLength < 1) {
      errors.push("contact.form.fields requires a valid " + id + " control")
    } else {
      requireText(field.label, "contact form label")
      requireText(field.missing, "contact form missing message")
    }
  }
  if (fields.length !== 3) errors.push("contact.form.fields requires exactly three provider fields")
  return { errors, warnings }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const publicDir = fileURLToPath(new URL("../public", import.meta.url))
  const result = auditContent(configuration, url => {
    const file = path.join(publicDir, decodeURIComponent(url))
    return existsSync(file) && statSync(file).isFile()
  })
  for (const warning of result.warnings) console.warn("WARNING | " + warning)
  for (const error of result.errors) console.error("ERROR | " + error)
  console.log(result.errors.length + " errors, " + result.warnings.length + " warnings")
  process.exitCode = result.errors.length ? 1 : 0
}
