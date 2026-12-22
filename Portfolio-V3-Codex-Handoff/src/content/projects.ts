import type { Project } from "./types"

export const work = {
  eyebrow: "Projects",
  title: "Selected work.",
  intro: "Python APIs and real-time messaging.",
  empty: "No projects available.",
  defaultSlug: "inventory-api",
}
export const projects: Project[] = [
  {
    slug: "inventory-api",
    title: "Inventory API",
    summary: "Zero stock is valid. A zero price is rejected.",
    stack: ["FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL"],
    preview: { src: "/media/Inventory-API-Flow.mp4", description: "A zero price returns 422 before a database write. With a positive price and zero stock, validation passes and the product is created with status 201." },
    links: [
      { label: "Source code", url: "" },
      { label: "Live demo", url: "" },
      { label: "Documentation", url: "" },
    ],
    study: {
      published: true,
      category: "Selected work / Python",
      discipline: "Backend development",
      exampleLabel: "API request",
      title: "Inventory API.",
      intro: "A product can sell out and still belong in the catalogue. The demo accepts zero stock but rejects a zero price.",
      sections: [
        { title: "The challenge", text: "One rule for both fields would reject valid stock counts or allow free products." },
        { title: "The decision", text: "Pydantic checks each field before the demo writes to PostgreSQL." },
        { title: "The result", text: "The API returns the saved product or identifies the field that needs fixing." },
      ],
    },
  },
  { slug: "task-management-api", title: "Task Management API", summary: "A Python API for managing tasks.", stack: ["Python", "FastAPI"] },
  { slug: "nexchat", title: "NexChat", summary: "Real-time messaging with Socket.IO.", stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"] },
]
