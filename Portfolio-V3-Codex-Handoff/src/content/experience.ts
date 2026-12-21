import type { Experience } from "./types"

export const experienceHeading = "Experience"
export const experiences: Experience[] = [
  {
    slug: "cognizant",
    title: "Cognizant",
    role: "System Architect Intern",
    period: "April – July 2026",
    summary: "Built an insurance claim workflow during Pega Constellation training.",
    preview: { src: "/media/Experience-Cognizant-Motion.mp4", description: "Claim handling overview" },
    study: {
      title: "Claim routing",
      intro: "The claim amount determines who needs to approve it.",
      media: { src: "/media/Cognizant-Claim-Routing.mp4", description: "Adjuster and manager approval paths" },
      sections: [
        { title: "Verification", text: "An adjuster checks the submitted claim." },
        { title: "Approval", text: "Claims up to 100,000 need only adjuster approval. Higher amounts also need manager approval." },
        { title: "Correction", text: "Rejected claims return for correction and resubmission." },
      ],
    },
  },
  {
    slug: "wild-by-nature",
    title: "Wild By Nature Global Pvt. Ltd.",
    role: "Web Developer",
    summary: "Worked on the company website during my final year of engineering.",
  },
]
