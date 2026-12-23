import type { ClaimFlow, Entry, Link, Project, Study } from "./types"

export function visible<T extends Entry>(entries: T[]): T[] {
  const seen = new Set<string>()
  for (const entry of entries) {
    if (typeof entry.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) ||
        /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(entry.slug) || seen.has(entry.slug)) {
      throw new Error("Invalid or repeated slug " + entry.slug)
    }
    seen.add(entry.slug)
  }
  return entries.filter(entry => !entry.hidden)
}

export function nonblank(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

// Media is packaged locally in the static export. Reject traversal, query
// strings and protocol-relative or executable URLs before passing to a player.
export function localMediaPath(value: unknown): value is string {
  if (typeof value !== "string" || !value.startsWith("/media/")) return false
  try {
    const path = decodeURIComponent(value)
    return !/[\\?#%]/.test(path) && !Array.from(path).some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127) &&
      path.slice(7).split("/").every(part => nonblank(part) && part !== "." && part !== "..")
  } catch {
    return false
  }
}

export function usableMedia(media: Entry["preview"]): media is NonNullable<Entry["preview"]> {
  return !!media && localMediaPath(media.src) && nonblank(media.description) &&
    (media.poster === undefined || localMediaPath(media.poster))
}

// Experience studies require explicit publication. Projects keep their existing opt-out model.
export function hasPublicStudy<T extends Entry>(entry: T): entry is T & { study: Study } {
  const { study } = entry
  if (entry.hidden || !study || study.published === false) return false
  if ("role" in entry && (!study.published || typeof entry.role !== "string" || !entry.role.trim())) return false
  const media = studyMedia(entry)
  return Boolean(nonblank(entry.title) && nonblank(entry.summary) &&
    (study.heading === undefined || nonblank(study.heading)) &&
    nonblank(study.title) && nonblank(study.intro) && usableMedia(media) &&
    Array.isArray(study.sections) && study.sections.length &&
    study.sections.every(row => row && nonblank(row.title) && nonblank(row.text) &&
      (row.caption === undefined || nonblank(row.caption))))
}

export function studyParams(entries: Entry[]) {
  return visible(entries).filter(hasPublicStudy).map(({ slug }) => ({ slug }))
}

// Static export requires a parameter even when the collection has no public
// studies. This reserved, invalid content slug reaches the route's notFound().
// Consumers such as a future sitemap must use studyParams instead.
export function staticStudyParams(entries: Entry[]) {
  const params = studyParams(entries)
  return params.length ? params : [{ slug: "__no-published-studies__" }]
}

export function studyMedia(entry: Entry) {
  return entry.study?.media ?? entry.preview
}

export function publicLinks<T extends Link>(links: T[] = []): T[] {
  return links.filter(({ label, url }) => {
    if (!nonblank(label) || !nonblank(url) || !/^https:\/\//i.test(url) ||
        /[\s\\]/.test(url)) return false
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

export function shortPeriod(period: string) {
  return period.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/g, "$1")
}

export function requiresManager(flow: ClaimFlow, amount: number) {
  return amount > flow.limit
}

// Pass only visible, public overview data across the server/client boundary.
export function projectOptions(entries: Project[]) {
  return visible(entries).map(entry => {
    const { slug, title, summary, stack, preview, links } = entry
    const studyPath = hasPublicStudy(entry) ? `/projects/${slug}/` : undefined
    return { slug, title, summary, stack, preview: usableMedia(preview) ? preview : undefined, links: publicLinks(links), studyPath }
  })
}

export function selectedProject<T extends { slug: string }>(
  options: T[], requested: string | null, defaultSlug: string,
): T | undefined {
  return options.find(p => p.slug === requested) ??
    options.find(p => p.slug === defaultSlug) ?? options[0]
}
