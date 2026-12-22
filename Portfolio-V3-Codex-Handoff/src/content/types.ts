export type Media = { src: string; description: string; poster?: string }
export type Link = { label: string; url: string }
export type ClaimFlow = {
  label: string
  limit: number
  example: number
  review: string
  approve: string
  manager: string
  correct: string
  resolved: string
}
export type Study = {
  published?: boolean
  companyName?: string
  cardLink?: boolean
  heading?: string
  verification?: string
  flow?: ClaimFlow
  title: string
  intro: string
  media?: Media & { aspectRatio?: string; caption?: string }
  sections: { title: string; text: string; caption?: string }[]
}
export type Entry = {
  slug: string
  title: string
  summary: string
  hidden?: boolean
  preview?: Media
  links?: Link[]
  study?: Study
}
export type Experience = Entry & { role: string; period?: string }
export type Project = Entry & {
  stack: string[]
  study?: Study & { category?: string; discipline?: string; exampleLabel?: string }
}
