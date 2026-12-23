import { expect, test, type Page } from "@playwright/test";
import { contact } from "../../src/content/contact";
import { site } from "../../src/content/site";

const active = (page: Page) => page.locator("nav [aria-current]");
const summary = (page: Page) => page.locator("#contact summary");
const fields = (page: Page) => page.locator("#contact input:not([hidden]), #contact textarea");
const send = (page: Page) => page.locator("#contact form button");

async function enter(page: Page) {
  await page.goto("/#contact");
  await expect(active(page)).toHaveText("/Contact");
  await page.evaluate(() => document.fonts.ready);
  await page.locator("#contact img").evaluate(img => (img as HTMLImageElement).decode());
}

test("all channels resolve from content, retain the selected project and support history", async ({ page }) => {
  await page.goto("/?project=nexchat#projects");
  await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
  await page.locator('nav a[href$="#contact"]').click();
  await expect(active(page)).toHaveText("/Contact");
  await expect(page).toHaveURL("/?project=nexchat#contact");
  await page.reload();
  await expect(active(page)).toHaveText("/Contact");
  await expect(page.locator("#contact h2")).toHaveText(contact.title);
  await expect(summary(page)).toHaveAccessibleName(contact.form.open);
  const links = page.locator("#contact ul a");
  await expect(links).toHaveText([contact.emailLabel, ...contact.socials.map(link => link.label)]);
  expect(await links.evaluateAll(nodes => nodes.map(n => n.getAttribute("href"))))
    .toEqual(["mailto:" + contact.email, ...contact.socials.map(link => link.url)]);
  await page.goBack();
  await expect(active(page)).toHaveText("/Projects");
  await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
  await page.goForward();
  await expect(active(page)).toHaveText("/Contact");
  const length = await page.evaluate(() => history.length);
  await page.locator("#skills").evaluate(n => n.scrollIntoView());
  await expect(active(page)).toHaveText("/Skills");
  await page.keyboard.press("End");
  await expect(active(page)).toHaveText("/Contact");
  expect(await page.evaluate(() => history.length)).toBe(length);
});

test("required fields, keyboard order, Escape, retained input and no invalid message transport", async ({ page }) => {
  await enter(page);
  const attempts: string[] = [];
  await page.route("**/*", route => {
    const request = route.request();
    if (request.method() !== "GET" || request.isNavigationRequest() || /web3forms|mailto/i.test(request.url())) {
      attempts.push(request.method());
      return route.abort();
    }
    return route.continue();
  });
  await summary(page).press("Enter");
  await expect(summary(page)).toHaveAccessibleName(contact.form.close);
  const form = page.locator("#contact form");
  await expect(form).toHaveAccessibleName(contact.form.title);
  await expect(form).toHaveAttribute("method", "dialog");
  await expect(form).toHaveAttribute("data-state", "idle");
  await expect(page.locator("#contact details + p")).toHaveText(contact.form.hint);
  await expect(send(page)).toBeEnabled();
  for (const [index, field] of contact.form.fields.entries()) {
    const input = fields(page).nth(index);
    await expect(input).toBeFocused();
    await expect(input).toHaveAccessibleName(field.label);
    await expect(input).toHaveJSProperty("required", true);
    if (field.kind !== "textarea") {
      await expect(input).toHaveAttribute("type", field.kind);
      await expect(input).toHaveAttribute("autocomplete", field.autoComplete);
    }
    await input.fill(["Example", "sample@example.org", "Testing only"][index]);
    if (index < 2) await page.keyboard.press("Tab");
  }
  await fields(page).nth(1).fill("incomplete");
  await fields(page).nth(1).press("Enter");
  await expect(fields(page).nth(1)).toHaveAccessibleDescription(contact.form.invalidEmail);
  await form.evaluate(el => (el as HTMLFormElement).requestSubmit());
  await expect(page).toHaveURL("/#contact");
  await expect(form).toHaveAttribute("data-state", "idle");
  await page.keyboard.press("Escape");
  await expect(summary(page)).toBeFocused();
  await expect(form).toBeHidden();
  await page.keyboard.press("Space");
  await expect(fields(page).last()).toHaveValue("Testing only");
  await summary(page).click();
  await expect(form).toBeHidden();
  expect(attempts).toEqual([]);
});

for (const route of ["/experience/cognizant/", "/experience/wild-by-nature/", "/projects/inventory-api/"]) {
  test(`Contact link from ${route} and native Back`, async ({ page }) => {
    await page.goto(route);
    await page.locator('nav a[href="/#contact"]').click();
    await expect(active(page)).toHaveText("/Contact");
    await expect(page.locator("#contact h2")).toBeInViewport();
    await page.goBack();
    await expect(page).toHaveURL(route);
    await expect(active(page)).toHaveText(route.startsWith("/projects") ? "/Projects" : "/Experience");
  });
}

test.describe("static HTML", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("anchors and the disclosure work without script and cannot submit", async ({ page }) => {
    await page.goto("/");
    await page.locator('nav a[href="/#contact"]').click();
    await expect(page.locator("#contact h2")).toBeInViewport();
    await page.locator("#contact img").evaluate(n => (n as HTMLImageElement).decode());
    await summary(page).click();
    await expect(fields(page).first()).toBeVisible();
    await expect(send(page)).toBeDisabled();
    await expect(page.locator("#message-status")).toContainText(contact.form.noScript);
    await expect(page.locator("#message-status a")).toHaveAttribute("href", "mailto:" + contact.email);
    await fields(page).first().press("Enter");
    await expect(page).toHaveURL("/#contact");
    await summary(page).click();
    await page.locator('nav a[href="/#home"]').click();
    await expect(page.locator("h1")).toBeInViewport();
  });
});

test.describe("phone", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("touch, safe area, compact ruler, mobile back and smaller keyboard viewport", async ({ page }) => {
    await enter(page);
    const session = await page.context().newCDPSession(page);
    await session.send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom: 34 } });
    await summary(page).tap();
    await expect(summary(page)).toHaveAccessibleName(contact.form.back);
    await expect(page.locator("#message-status a")).toHaveAttribute("href", "mailto:" + contact.email);
    await page.setViewportSize({ width: 390, height: 476 });
    await fields(page).last().tap();
    await expect(fields(page).last()).toBeFocused();
    await expect.poll(() => page.evaluate(() =>
      document.querySelector("nav")!.getBoundingClientRect().top -
      document.querySelector("#contact textarea")!.getBoundingClientRect().bottom)).toBeGreaterThan(4);
    await page.setViewportSize({ width: 390, height: 844 });
    await summary(page).tap();
    await expect(page.locator("#contact h2")).toBeVisible();
    const all = page.getByRole("button", { name: contact.allSections });
    await expect(all).toBeInViewport({ ratio: 1 });
    await all.tap();
    await expect(page.locator("nav").getByRole("link")).toHaveText(site.navigation.map(n => n.label));
    await page.locator("nav").getByText("/Skills").tap();
    await expect(active(page)).toHaveText("/Skills");
  });
});

const sizes = [[320,640], [390,844], [390,1180], [390,1360], [393,877], [412,924], [768,1024], [1024,768], [1280,720], [1366,768], [1440,700], [1440,900], [1536,730], [1920,1080], [2400,1440], [2560,1440]];

for (const [width, height] of sizes) {
  test(`Contact and form layout, focus and ruler clearance at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await enter(page);
    const desktop = width >= 1024;
    for (const open of [false, true]) {
      if (open) {
        await summary(page).click();
        await expect(fields(page).first()).toBeFocused();
        await expect(send(page)).toBeEnabled();
        await expect(send(page)).toHaveAccessibleDescription(contact.form.privacy);
        await expect(page.locator("#contact img")).toBeHidden();
        await expect(page.locator("#contact h2")).toBeVisible({ visible: desktop });
        const label = (await page.locator("#contact label").first().boundingBox())!;
        const notice = (await page.locator(desktop ? "#contact details + p" : "#message-status").boundingBox())!;
        if (desktop) expect(notice.x + notice.width).toBeLessThan(label.x);
        else expect(notice.y + notice.height).toBeLessThan(label.y);
        for (const input of await fields(page).all()) {
          await input.focus();
          await expect(input).toHaveCSS("outline-style", "solid");
          await expect.poll(() => input.evaluate(n => {
            const box = n.getBoundingClientRect();
            return box.top >= 4 && box.bottom + 4 < document.querySelector("nav")!.getBoundingClientRect().top;
          })).toBe(true);
        }
      } else {
        await expect(page.locator("#contact img")).toBeVisible();
        const title = (await page.locator("#contact h2").boundingBox())!;
        const cable = (await page.locator("#contact img").boundingBox())!;
        if (desktop) expect(title.x + title.width).toBeLessThan(cable.x);
        else expect(title.y + title.height).toBeLessThan(cable.y);
      }
      const targets = page.locator("#contact :is(summary, a, input, textarea, button):visible");
      for (const node of await targets.all()) {
        const box = (await node.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(Math.min(box.height, box.width)).toBeGreaterThanOrEqual(44);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const bottom = await targets.evaluateAll(nodes => Math.max(...nodes.map(n => n.getBoundingClientRect().bottom)));
      const ruler = (await page.locator("nav").boundingBox())!;
      expect(ruler.y - bottom).toBeGreaterThan(12);
      await expect(active(page)).toHaveText("/Contact");
    }
  });
}
