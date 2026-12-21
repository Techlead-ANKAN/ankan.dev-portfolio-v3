import type { Entry, Link } from "./types"

export function visible<T extends Entry>(entries: T[]): T[] {
  const seen = new Set<string>()
  for (const entry of entries) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) || seen.has(entry.slug)) {
      throw new Error("Invalid or repeated slug " + entry.slug)
    }
    seen.add(entry.slug)
  }
  return entries.filter(entry => !entry.hidden)
}

export function studyParams(entries: Entry[]) {
  return visible(entries).filter(entry => entry.study).map(({ slug }) => ({ slug }))
}

export function studyMedia(entry: Entry) {
  return entry.study?.media ?? entry.preview
}

export function publicLinks<T extends Link>(links: T[] = []): T[] {
  return links.filter(({ label, url }) => {
    if (!label.trim()) return false
    try {
      const parsed = new URL(url)
      return parsed.protocol === "https:" && !parsed.username && !parsed.password
    } catch {
      return false
    }
  })
}

export function draftURL(email: string, subject: string, body: string) {
  if (!/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return null
  return "mailto:" + email + "?subject=" + encodeURIComponent(subject.replace(/[\r\n]/g, " ")) + "&body=" + encodeURIComponent(body)
}
