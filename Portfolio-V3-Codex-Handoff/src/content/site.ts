// Shared public identity. The Home layout keeps its own punctuation.
export const identity = {
  nameLines: ["Ankan", "Maity"],
  profession: "Python Backend Developer",
  location: "Kolkata, India",
}

export const fullName = identity.nameLines.join(" ")

export const site = {
  language: "en",
  title: `${fullName} | ${identity.profession} & Software Engineer`,
  description: "Ankan Maity is a Python backend developer in Kolkata, India. Explore his work with FastAPI and PostgreSQL, full-stack development experience and software case studies.",
  navigation: [
    { id: "home", label: "/Home" },
    { id: "about", label: "/About" },
    { id: "experience", label: "/Experience" },
    { id: "projects", label: "/Projects" },
    { id: "skills", label: "/Skills" },
    { id: "contact", label: "/Contact" },
  ],
  customSections: [] as { id: string; title: string; paragraphs: string[] }[],
  labels: {
    sections: "Sections",
    unavailable: "Section not available yet",
    skip: "Skip to content", preview: "Project preview", expand: "Expand", close: "Close",
    play: "Play", pause: "Pause", replay: "Replay", caseStudy: "View case study",
    backProjects: "Back to Projects", backExperience: "Back to Experience",
    next: "Next", previous: "Previous", fallback: "Preview unavailable",
  },
  splashWord: "ankan",
  motion: { enabled: true, transitionMs: 240, videoLoop: true },
}
