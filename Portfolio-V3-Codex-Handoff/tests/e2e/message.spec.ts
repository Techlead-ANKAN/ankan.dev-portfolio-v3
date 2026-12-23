import { expect, test, type Page, type Route } from "@playwright/test";
import { contact } from "../../src/content/contact";
import { timeoutMs } from "../../src/components/sections/submitMessage";

const { form } = contact;
const draft = { name: "Sample Visitor", email: "sample@example.org", message: "Mock only & + ?\nSecond line" };
const send = (page: Page) => page.locator("#contact form button");
const status = (page: Page) => page.locator("#contact [role=status]");
const fields = (page: Page) => page.locator("#contact :is(input:not([hidden]), textarea)");

test.use({ reducedMotion: "reduce", serviceWorkers: "block" });

// Deny external requests even if the application endpoint changes.
async function open(page: Page, respond: (route: Route) => Promise<void>) {
  const origin = new URL(test.info().project.use.baseURL!).origin;
  let calls = 0;
  await page.route("**/*", route => {
    const request = route.request();
    if (request.method() === "GET" && new URL(request.url()).origin === origin) return route.continue();
    calls++;
    if (request.url() !== "https://api.web3forms.com/submit" || request.method() !== "POST") {
      return route.abort();
    }
    return respond(route);
  });
  await page.goto("/#contact");
  await expect(page.locator("nav [aria-current]")).toHaveText("/Contact");
  await page.locator("#contact summary").press("Enter");
  await expect(send(page)).toBeEnabled();
  return () => calls;
}

async function fill(page: Page) {
  for (const [key, value] of Object.entries(draft)) {
    await page.locator(`#contact [name="${key}"]`).fill("  " + value + "  ");
  }
}

async function retained(page: Page) {
  for (const [key, value] of Object.entries(draft)) {
    expect((await page.locator(`#contact [name="${key}"]`).inputValue()).trim()).toBe(value);
  }
  await expect(send(page)).toBeEnabled();
  await expect(page.locator("#contact a:visible").first()).toHaveAttribute("href", "mailto:" + contact.email);
  await expect(page).toHaveURL("/#contact");
}

test("keyboard validation trims whitespace, announces errors and focuses the first invalid control", async ({ page }) => {
  const calls = await open(page, r => r.abort());
  const inputs = fields(page);
  await inputs.first().fill("  ");
  await inputs.nth(1).press("Enter");
  await expect(inputs.first()).toBeFocused();
  for (const [i, field] of form.fields.entries()) {
    const input = inputs.nth(i);
    await expect(input).toHaveAccessibleDescription(field.missing);
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAttribute("maxlength", String(field.maxLength));
  }
  await fill(page);
  await expect(page.locator("#contact [role=alert]")).toHaveCount(0);
  await inputs.nth(1).fill("broken@");
  await send(page).press("Enter");
  await expect(inputs.nth(1)).toBeFocused();
  await expect(inputs.nth(1)).toHaveAccessibleDescription(form.invalidEmail);
  await inputs.nth(1).fill(draft.email);
  await inputs.last().evaluate((n, length) => { (n as HTMLTextAreaElement).value = "x".repeat(length + 1); }, form.fields[2].maxLength);
  await send(page).click();
  await expect(inputs.last()).toHaveAccessibleDescription(form.tooLong(form.fields[2].maxLength));
  expect(calls()).toBe(0);
});

test("explicit keyboard submit sends only the trimmed fields once and clears only on acceptance", async ({ page }) => {
  let release!: () => void;
  const waiting = new Promise<void>(resolve => { release = resolve; });
  let payloadOK = false;
  const calls = await open(page, async route => {
    const request = route.request();
    const { access_key, ...data } = request.postDataJSON();
    payloadOK = typeof access_key === "string" && !!access_key.trim()
      && request.headers()["accept"] === "application/json";
    expect(data).toEqual({ ...draft, subject: form.subject, from_name: form.sender });
    await waiting;
    await route.fulfill({ json: { success: true } });
  });
  await fill(page);
  expect(calls()).toBe(0);
  await page.keyboard.press("Tab");
  await expect(send(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(status(page)).toHaveText(form.feedback.pending);
  await expect(send(page)).toBeDisabled();
  await expect(send(page)).toHaveAttribute("aria-busy", "true");
  await expect(fields(page).last()).not.toBeEditable();
  await page.locator("#contact form").evaluate(node => {
    node.querySelector("button")!.click();
    (node as HTMLFormElement).requestSubmit();
  });
  await expect.poll(calls).toBe(1);
  expect(payloadOK).toBe(true);
  release();
  await expect(status(page)).toHaveText(form.feedback.success);
  await expect(send(page)).toBeEnabled();
  for (const field of await fields(page).all()) await expect(field).toHaveValue("");
  expect(calls()).toBe(1);
  await expect(page).toHaveURL("/#contact");
  await fields(page).first().fill("New draft");
  await expect(status(page)).toBeEmpty();
});

test("the hidden botcheck rejects locally without dispatch or success", async ({ page }) => {
  const calls = await open(page, r => r.abort());
  await fill(page);
  const trap = page.locator("[name=botcheck]");
  await expect(trap).toBeHidden();
  await trap.evaluate(input => { (input as HTMLInputElement).checked = true; });
  await send(page).click();
  await expect(status(page)).toHaveText(form.feedback.rejected);
  await retained(page);
  expect(calls()).toBe(0);
});

for (const [name, response, feedback] of [
  ["logical rejection", { json: { success: false, message: "untrusted" } }, "rejected"],
  ["HTTP failure despite success body", { status: 400, json: { success: true } }, "rejected"],
  ["rate limit", { status: 429 }, "limited"],
  ["server error", { status: 503 }, "uncertain"],
  ["invalid JSON", { body: "<html>" }, "uncertain"],
  ["invalid success type", { json: { success: "true" } }, "uncertain"],
  ["network abort", null, "uncertain"],
] as const) {
  test(`${name} retains the draft until explicit retry succeeds`, async ({ page }) => {
    let retry = false;
    const calls = await open(page, r => {
      if (retry) return r.fulfill({ json: { success: true } });
      return response ? r.fulfill(response) : r.abort("aborted");
    });
    await fill(page);
    await send(page).click();
    await expect(status(page)).toHaveText(form.feedback[feedback]);
    await retained(page);
    expect(calls()).toBe(1);
    retry = true;
    await send(page).click();
    await expect(status(page)).toHaveText(form.feedback.success);
    expect(calls()).toBe(2);
  });
}

test("offline leaves the draft editable without a request", async ({ page }) => {
  const calls = await open(page, r => r.abort());
  await fill(page);
  await page.context().setOffline(true);
  await send(page).click();
  await expect(status(page)).toHaveText(form.feedback.offline);
  await retained(page);
  expect(calls()).toBe(0);
});

test("timeout aborts without retry and preserves edits across closing and reopening", async ({ page }) => {
  await page.clock.install();
  const calls = await open(page, async () => { /* Hold until the browser aborts. */ });
  await fill(page);
  const aborted = page.waitForEvent("requestfailed", req => req.url() === "https://api.web3forms.com/submit");
  await send(page).click();
  await expect(status(page)).toHaveText(form.feedback.pending);
  await expect.poll(calls).toBe(1);
  await page.clock.fastForward(timeoutMs + 1);
  await aborted;
  await expect(status(page)).toHaveText(form.feedback.timeout);
  await expect(status(page)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#contact summary")).toBeFocused();
  await page.keyboard.press("Enter");
  await retained(page);
  await page.clock.fastForward(timeoutMs * 2);
  expect(calls()).toBe(1);
});
