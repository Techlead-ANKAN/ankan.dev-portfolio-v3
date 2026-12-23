import { contact } from "../../content/contact";

export const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
export const timeoutMs = 15000;
export type Result = Exclude<keyof typeof contact.form.feedback, "pending">;
type Draft = Record<(typeof contact.form.fields)[number]["id"], string>;

export async function submitMessage(
  { name, email, message }: Draft,
  controller: AbortController,
): Promise<Result> {
  if (!accessKey) return "rejected";
  if (!navigator.onLine) return "offline";

  const timer = setTimeout(() => controller.abort("timeout"), timeoutMs);
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: controller.signal,
      redirect: "error",
      credentials: "omit",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        name, email, message,
        from_name: contact.form.sender,
        subject: contact.form.subject,
      }),
    });
    if (response.status === 429) return "limited";
    if (!response.ok) return response.status >= 500 ? "uncertain" : "rejected";
    const data: unknown = await response.json();
    if (data && typeof data === "object" && "success" in data) {
      if (data.success === true) return "success";
      if (data.success === false) return "rejected";
    }
    return "uncertain";
  } catch {
    return controller.signal.reason === "timeout" ? "timeout" : "uncertain";
  } finally {
    clearTimeout(timer);
  }
}
