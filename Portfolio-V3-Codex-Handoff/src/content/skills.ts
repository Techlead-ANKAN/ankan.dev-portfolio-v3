// Seconds in the supplied 20-second demonstration. A return travels towards the list.
export type Pulse = [start: number, end: number, direction?: "return"]
export type SkillGroup = { title: string; items: string[]; panel?: "backend" | "frontend" }
type Signal = { role: string; pulses: Pulse[] }

// The profile example is tied to the timed illustration, independent of the
// owner's public identity.
export const skills = {
  heading: "Skills in practice",
  subtitle: "How a display name goes from a React form to PostgreSQL.",
  columns: ["Technology", "Role", "Stack"],
  groups: [
    { title: "Backend", panel: "backend", items: ["FastAPI", "Pydantic", "Python", "SQLAlchemy", "PostgreSQL"] },
    { title: "Frontend", panel: "frontend", items: ["JavaScript", "React", "HTML + CSS"] },
  ] as SkillGroup[],
  // Original starter entries outside this illustration. Move to groups to publish.
  unpublished: [
    { title: "Databases", items: ["MongoDB"] },
    { title: "Tools", items: ["Git", "VS Code"] },
  ],
  controls: { play: "Play workflow", pause: "Pause workflow", replay: "Replay workflow" },
  signals: {
    FastAPI: { role: "HTTP routing", pulses: [[1.65, 2.55], [9.45, 10.35]] },
    Pydantic: { role: "Input validation", pulses: [[2.75, 3.8], [10.7, 11.65]] },
    Python: { role: "Business logic", pulses: [[11.85, 12.8]] },
    SQLAlchemy: { role: "Database access", pulses: [[13.2, 14.2]] },
    PostgreSQL: { role: "Storage", pulses: [[14.6, 15.87]] },
    JavaScript: { role: "Form events", pulses: [[0.48, 1.5], [8, 9.15]] },
    React: { role: "Component state", pulses: [[0.06, 0.97], [5.05, 6.04, "return"], [7.07, 7.94], [16.91, 17.98, "return"]] },
    "HTML + CSS": { role: "Layout and styles", pulses: [[5.35, 6.32, "return"], [17.3, 18.36, "return"]] },
  } as Record<string, Signal>,
  flow: {
    description: "In this example, React submits a single letter. The backend checks the signed-in user and rejects the short name (422) without writing it. After correction, validation passes, Python applies the change and SQLAlchemy writes it to PostgreSQL. Once the transaction commits, the server returns 200 OK and React shows the saved name.",
    duration: 20,
    request: "PATCH /me",
    field: "Display name",
    name: "Ankan Maity",
    stages: ["Route", "Validate", "Apply", "Write", "Store"],
    bridge: [[1, 1.8], [4.1, 5, "return"], [8.8, 9.6], [16.2, 17.1, "return"]] as Pulse[],
    backend: {
      waiting: "Waiting for a request",
      routing: "Checking the signed-in user",
      validating: "Validating the display name",
      rejected: "422  /  Use at least 2 characters",
      applying: "Applying profile changes",
      writing: "Writing the update",
      storing: "Committing the transaction",
      saved: "200 OK  /  Display name saved",
    },
    frontend: {
      editing: "Editing profile", sending: "Submitting…", rejected: "Name too short",
      saved: "Profile updated", save: "Save", pending: "…", done: "Saved",
    },
  },
}
