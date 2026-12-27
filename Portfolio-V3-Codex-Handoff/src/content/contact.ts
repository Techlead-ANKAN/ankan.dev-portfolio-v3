import { fullName, identity } from "./site.ts"

export type Social = { label: string; url: string; icon?: string }

export type MessageState = "idle" | "pending" | "success" | "error"
export type ContactField = {
  id: "name" | "email" | "message"
  maxLength: number
  missing: string
  label: string
  kind: "text" | "email" | "textarea"
  autoComplete?: string
  required: boolean
}

export function emailLink(address: string) {
  return /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(address) ? "mailto:" + address : null
}

export const contact = {
  eyebrow: `${fullName} / ${identity.location}`,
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
      { id: "name", maxLength: 100, missing: "Enter your name.", label: "Your name", kind: "text", autoComplete: "name", required: true },
      { id: "email", maxLength: 254, missing: "Enter your email address.", label: "Email address", kind: "email", autoComplete: "email", required: true },
      { id: "message", maxLength: 5000, missing: "Write a message.", label: "Message", kind: "textarea", required: true },
    ] satisfies ContactField[],
    subject: "Portfolio enquiry",
    sender: `${fullName} Portfolio`,
    hint: "I’ll reply to the email you enter.",
    privacy: "I will use your contact details to reply to your message.",
    invalidEmail: "Enter a valid email address.",
    tooLong: (limit: number) => `Use at most ${limit} characters.`,
    feedback: {
      pending: "Sending…",
      success: "Thanks for reaching out! Your message was sent.",
      rejected: "The message could not be sent. Please try again or email me.",
      limited: "Too many requests. Please try later or email me.",
      offline: "You’re offline. Reconnect before sending.",
      uncertain: "Couldn’t confirm sending. Retrying may send a duplicate.",
      timeout: "Confirmation timed out. Retrying may send a duplicate.",
    },
    action: "Send message",
    noScript: "Sending requires JavaScript.",
    unavailable: "The form is currently unavailable. Please email me instead.",
    alternative: "Email me instead",
    required: "Required",
  },
}
