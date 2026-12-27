import type { Metadata } from "next"
import type { Entry, Study } from "./types"
import { fullName, identity, site } from "./site.ts"
import { contact } from "./contact.ts"
import { experiences } from "./experience.ts"
import { projects } from "./projects.ts"
import { hasPublicStudy, publicLinks, visible, studyMedia } from "./selectors.ts"

export const origin = "https://techlead-ankan.in"
export const brand = "Techlead Ankan"
type Published = Entry & { study: Study }
export const published = () => [...visible(experiences), ...visible(projects)].filter(hasPublicStudy)
export const absolute = (path: string) => new URL(path, origin).href

export function presentation(entry?: Published) {
  const employer = entry && "role" in entry
  const path = entry ? `/${employer ? "experience" : "projects"}/${entry.slug}/` : "/"
  const heading = entry?.study.heading ?? entry?.study.title
  const name = employer ? `${heading} \u00b7 ${entry.study.companyName ?? entry.title}` : entry?.title ?? site.title
  const title = entry ? name + " | " + (employer ? fullName : site.title) : site.title
  const description = employer
    ? entry.summary === entry.study.intro ? name + ": " + entry.summary : entry.summary + " " + entry.study.intro
    : entry?.study.intro ?? site.description
  const image = {
    url: absolute("/social/" + (entry ? path.split("/").filter(Boolean).join("-") : "home") + ".png"),
    width: 1200, height: 630, alt: entry ? name + " by " + fullName : site.title,
  }
  return { title, description, url: absolute(path), image, name, path }
}

export function pageMetadata(entry?: Published): Metadata {
  const { title, description, url, image } = presentation(entry)
  return {
    title, description, alternates: { canonical: url },
    authors: [{ name: fullName, url: absolute("/") }],
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: { type: "website", title, description, url, siteName: brand, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

export function structuredData(entry?: Published) {
  const { title, description, url, image, name } = presentation(entry)
  const pixels = (value: number) => ({ "@type": "QuantitativeValue", value, unitText: "px" })
  const person = { "@id": absolute("/#person") }
  const website = { "@id": absolute("/#website") }
  const page = { "@id": url + "#page" }
  const work = { "@id": url + "#work" }
  const trail = { "@id": url + "#breadcrumbs" }
  const graph: Record<string, unknown>[] = [
    { ...person, "@type": "Person", name: fullName, alternateName: brand, url: absolute("/"),
      description: identity.profession, homeLocation: { "@type": "City", name: "Kolkata, West Bengal, India" },
      sameAs: publicLinks(contact.socials).filter(link => ["GitHub", "LinkedIn"].includes(link.label)).map(link => link.url) },
    { ...website, "@type": "WebSite", name: brand, alternateName: fullName, url: absolute("/"), publisher: person, inLanguage: site.language },
    { ...page, "@type": entry ? "WebPage" : "ProfilePage", name: title, description, url,
      inLanguage: site.language, isPartOf: website, author: person, mainEntity: entry ? work : person,
      primaryImageOfPage: { "@type": "ImageObject", url: image.url, contentUrl: image.url, width: pixels(image.width), height: pixels(image.height) },
      ...(entry && { breadcrumb: trail }) },
  ]
  if (entry) {
    graph.push(
      { ...work, "@type": "CreativeWork", name, description, author: person, url, mainEntityOfPage: page,
        associatedMedia: { "@type": "MediaObject", contentUrl: absolute(studyMedia(entry)!.src),
          description: studyMedia(entry)!.description } },
      { ...trail, "@type": "BreadcrumbList", itemListElement: [absolute("/"), url].map((item, index) =>
        ({ "@type": "ListItem", position: index + 1, name: index ? name : fullName, item })) },
    )
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")
}
