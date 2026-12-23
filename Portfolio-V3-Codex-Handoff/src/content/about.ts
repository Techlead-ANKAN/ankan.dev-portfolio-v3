import { identity } from "./site.ts"

export const about = {
  eyebrow: "About me",
  heading: "From full stack to Python APIs.",
  location: identity.location,
  photo: {
    src: "/media/pexels-igchandankumar-16473600.jpg",
    alt: "Vidyasagar Setu seen above Prinsep Ghat in Kolkata",
    available: true,
    placeholder: "Photo placeholder",
  },
  paragraphs: [
    "I started out building both sides of a web\u00a0app. The part that held my attention was what happened after someone clicked a button.",
    "Today I focus on validating requests, designing data models and building APIs with FastAPI.",
  ],
  education: [
    { award: "B.Tech in CSE", school: "Heritage Institute of Technology" },
    { award: "Diploma in CST", school: "Techno India" },
  ],
}
