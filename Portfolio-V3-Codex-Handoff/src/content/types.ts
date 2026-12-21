export type Media = { src: string; description: string; poster?: string }
export type Link = { label: string; url: string }
export type Study = {
  title: string
  intro: string
  media?: Media
  sections: { title: string; text: string }[]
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
export type Project = Entry & { stack: string[] }
