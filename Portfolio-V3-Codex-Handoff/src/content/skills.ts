export type SkillGroup = { title: string; items: string[] }

export const skills = {
  heading: "Skills in practice",
  groups: [
    { title: "Backend", items: ["Python", "FastAPI", "Pydantic", "SQLAlchemy"] },
    { title: "Databases", items: ["PostgreSQL", "MongoDB"] },
    { title: "Frontend", items: ["React", "JavaScript"] },
    { title: "Tools", items: ["Git", "VS Code"] },
  ] as SkillGroup[],
  display: "static" as "static" | "marquee",
  flow: {
    src: "/media/Skills-Flow.svg",
    description: "A profile edit fails validation, then a corrected name is saved and shown in React.",
  },
}
