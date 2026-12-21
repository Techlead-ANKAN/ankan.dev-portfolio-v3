export type Social = { label: string; url: string; icon?: string }

export const contact = {
  eyebrow: "Ankan Maity / Kolkata, India",
  title: "Let’s talk.",
  intro: "I’m looking for Python backend roles. Have a project or a team in mind?",
  email: "", // Enter your public email address before launch.
  emailLabel: "Email me",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ankan-maity/" },
    { label: "GitHub", url: "https://github.com/Techlead-ANKAN" },
    // Add another { label: "...", url: "https://..." }, here.
  ] as Social[],
  form: {
    title: "Write a message.",
    fields: [
      { id: "name", label: "Your name", kind: "text", required: true },
      { id: "email", label: "Email address", kind: "email", required: true },
      { id: "message", label: "Message", kind: "textarea", required: true },
    ],
    subject: "Portfolio enquiry",
    action: "Open email draft",
    hint: "Review and send the message in your email app.",
    copy: "Copy message",
    unavailable: "Email address pending",
    invalid: "Check the highlighted fields.",
  },
}
