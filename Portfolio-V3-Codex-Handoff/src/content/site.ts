export const site = {
  language: "en",
  title: "Ankan Maity | Python Backend Developer",
  description: "Selected projects, experience and skills of Ankan Maity.",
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
