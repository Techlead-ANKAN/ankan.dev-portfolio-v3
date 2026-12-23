import { identity } from "./site.ts"

export const home = {
  eyebrow: identity.profession,
  nameLines: identity.nameLines.map((line, index) =>
    index === identity.nameLines.length - 1 ? line + "." : line),
  intro: "I build APIs in Python and design the data models behind them.",
  action: { label: "See my work", href: "/#projects" },
  artwork: { src: "/media/stack.svg", alt: "Exploded view of an API stack" },
  layers: ["FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL"],
}
