import type { Experience } from "./types";

const approvalLimit = 100000;
const formattedLimit = approvalLimit.toLocaleString("en-IN");

export const experienceHeading = "Experience";
export const experiences: Experience[] = [
  {
    slug: "cognizant",
    title: "Cognizant",
    role: "System Architect Intern",
    period: "April – July 2026",
    summary:
      "Built an insurance claim workflow during Pega Constellation training.",
    preview: {
      src: "/media/Experience-Cognizant-Motion.mp4",
      description: "Claim handling overview",
    },
    study: {
      published: true,
      heading: "Insurance claims",
      title: "Claim routing",
      verification: "An adjuster checks the submitted claim.",
      flow: {
        label: "Example claim",
        limit: approvalLimit,
        example: 125000,
        review: "Adjuster review",
        approve: "Adjuster approval",
        manager: "Manager review",
        correct: "Correct and resubmit",
        resolved: "Resolved after approval",
      },
      intro: "The claim amount determines who needs to approve it.",
      media: {
        src: "/media/Cognizant-Claim-Routing.mp4",
        description: "Adjuster and manager approval paths",
      },
      sections: [
        {
          title: "Approval rule",
          caption: `Adjusters can approve up to ₹${formattedLimit}. Larger claims also need a manager.`,
          text: "Claims up to 100,000 need only adjuster approval. Higher amounts also need manager approval.",
        },
        {
          title: "Correction loop",
          caption: "If the manager returns a claim, the adjuster corrects and resubmits it.",
          text: "Rejected claims return for correction and resubmission.",
        },
        {
          title: "Case data",
          text: "The workflow connects the policy, the insured person and the beneficiary.",
        },
      ],
    },
  },
  {
    slug: "wild-by-nature",
    title: "Wild By Nature Global Pvt. Ltd.",
    role: "Full Stack Web Developer",
    period: "April – August 2025",
    summary:
      "Transformed a legacy PHP website into a modern MERN-based e-commerce platform, independently managing end-to-end development and deployment.",
    preview: {
      src: "/media/Experience-Wild-By-Nature-Motion.mp4",
      description: "Full-stack development and digital transformation overview",
    },
    study: {
      published: true,
      companyName: "Wild By Nature Global Private Limited",
      cardLink: true,
      title: "E-commerce Platform Transformation",
      intro:
        "Modernizing a legacy PHP system into a full-stack e-commerce platform with integrated authentication, payments, and administrative capabilities.",
      media: {
        src: "/media/Wild-By-Nature-Mentor-Flow.mp4",
        aspectRatio: "5 / 3",
        caption: "Sample mentor profile lookup",
        description:
          "A visitor selects a mentor. The website requests the profile by ID through the API, which retrieves the record from the database and returns it for display.",
      },
      sections: [
        {
          title: "Legacy System Migration",
          text: "Migrated the existing PHP-based system to the MERN stack using MongoDB, Express.js, React.js, and Node.js.",
        },
        {
          title: "E-commerce Development",
          text: "Developed an e-commerce platform with OTP-based authentication, Razorpay payment integration, and an admin panel.",
        },
        {
          title: "Media & SEO Optimization",
          text: "Integrated Cloudinary for media management and optimized the website for search engine visibility.",
        },
        {
          title: "Development & Deployment",
          text: "Independently managed the complete development lifecycle, from implementation and integration to deployment.",
        },
      ],
    },
  },
];
