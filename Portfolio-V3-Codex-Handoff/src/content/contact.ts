export type Social = { label: string; url: string; icon?: string }

export type MessageState = "idle" | "pending" | "success" | "error"
export type ContactField = {
  id: string
  label: string
  kind: "text" | "email" | "textarea"
  autoComplete?: string
  required: boolean
}

export function emailLink(address: string) {
  return /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(address) ? "mailto:" + address : null
}

export const contact = {
  eyebrow: "Ankan Maity / Kolkata, India",
  title: "Let’s talk.",
  intro: "I’m looking for Python backend roles. Have a project or a team in mind?",
  email: "mr.ankanmaity@gmail.com",
  cable: "/media/contact-cable.webp",
  allSections: "All sections",
  emailPending: "Email unavailable",
  emailLabel: "Email me",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ankan-maity/" },
    { label: "GitHub", url: "https://github.com/Techlead-ANKAN" },
    // Add another { label: "...", url: "https://..." }, here.
  ] as Social[],
  form: {
    open: "Write a message",
    close: "Close message form",
    back: "Back to Contact",
    title: "Write a message.",
    fields: [
      { id: "name", label: "Your name", kind: "text", autoComplete: "name", required: true },
      { id: "email", label: "Email address", kind: "email", autoComplete: "email", required: true },
      { id: "message", label: "Message", kind: "textarea", required: true },
    ] satisfies ContactField[],
    subject: "Portfolio enquiry",
    action: "Send message",
    unavailable: "Sending is currently unavailable.",
    alternative: "Email me instead",
    required: "Required",
  },
}
