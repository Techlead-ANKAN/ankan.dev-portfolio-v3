import type { ClaimFlow, Entry, Link, Project, Study } from "./types"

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

// Experience studies require explicit publication. Projects keep their existing opt-out model.
export function hasPublicStudy<T extends Entry>(entry: T): entry is T & { study: Study } {
  const { study } = entry
  if (entry.hidden || !study || study.published === false) return false
  if ("role" in entry && (!study.published || typeof entry.role !== "string" || !entry.role.trim())) return false
  const media = studyMedia(entry)
  return Boolean(entry.title.trim() && entry.summary.trim() &&
    (study.heading === undefined || study.heading.trim()) &&
    study.title.trim() && study.intro.trim() && media?.src.trim() && media.description.trim() &&
    study.sections.length && study.sections.every(row => row.title.trim() && row.text.trim() &&
      (row.caption === undefined || row.caption.trim())))
}

export function studyParams(entries: Entry[]) {
  return visible(entries).filter(hasPublicStudy).map(({ slug }) => ({ slug }))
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
    return { slug, title, summary, stack, preview, links: publicLinks(links), studyPath }
  })
}

export function selectedProject<T extends { slug: string }>(
  options: T[], requested: string | null, defaultSlug: string,
): T | undefined {
  return options.find(p => p.slug === requested) ??
    options.find(p => p.slug === defaultSlug) ?? options[0]
}
