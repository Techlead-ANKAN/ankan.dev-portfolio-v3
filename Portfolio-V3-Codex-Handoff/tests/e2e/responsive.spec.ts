import { expect, test, type Page } from "@playwright/test";
import { contact } from "../../src/content/contact";

test.use({ reducedMotion: "reduce", serviceWorkers: "block" });

async function enter(page: Page, path: string, active: string) {
  await page.goto(path);
  await expect(page.locator("nav [aria-current]")).toHaveText(active);
  await page.evaluate(() => document.fonts.ready);
}

async function noSpill(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
}

async function split(page: Page, left: string, right: string) {
  await expect(page.locator(left)).toBeVisible();
  await expect(page.locator(right)).toBeVisible();
  const a = (await page.locator(left).boundingBox())!;
  const b = (await page.locator(right).boundingBox())!;
  expect(a.x + a.width).toBeLessThanOrEqual(b.x + 1);
  expect(Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)).toBeGreaterThan(0);
}

for (const [width, height] of [[667,375], [844,390], [877,393]]) {
  test(`short landscape composition at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await enter(page, "/#home", "/Home");
    await split(page, "#home h1", "#home figure");
    const cta = (await page.locator('#home a[href="/#projects"]').boundingBox())!;
    const blog = (await page.locator('#home a[href="/blog/"]').boundingBox())!;
    expect(blog.x).toBeGreaterThan(cta.x + cta.width);
    expect(blog.y).toBeCloseTo(cta.y, 0);
    const ruler = (await page.locator("nav").boundingBox())!;
    expect(cta.y + cta.height + 4).toBeLessThan(ruler.y);
    expect(ruler.y + ruler.height).toBeCloseTo(height, 0);
    expect(ruler.height).toBeCloseTo(64, 0);
    await noSpill(page);
    await enter(page, "/#about", "/About");
    await split(page, "#about figure", "#about h2");
    await enter(page, "/#experience", "/Experience");
    await split(page, "#experience article:first-of-type h3", "#preview-cognizant");
    await enter(page, "/#projects", "/Projects");
    await split(page, "#projects [role=tablist]", "#projects [role=tabpanel]");
    await enter(page, "/#contact", "/Contact");
    await split(page, "#contact h2", "#contact img");
    await noSpill(page);
    await enter(page, "/experience/cognizant/", "/Experience");
    await split(page, "article[data-study] h1", "article[data-study] figure");
    await enter(page, "/projects/inventory-api/", "/Projects");
    await split(page, "article[data-study] h1", "article[data-study] figure");
    await noSpill(page);
  });
}

test("extreme narrow Inventory toolbar keeps all controls inside the page", async ({ page }) => {
  await page.setViewportSize({ width: 191, height: 474 });
  await enter(page, "/projects/inventory-api/", "/Projects");
  await noSpill(page);
  const expand = page.getByRole("button", { name: "Expand", exact: true });
  await expand.focus();
  const box = (await expand.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(191);
  await expand.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const play = (await dialog.getByRole("button", { name: /Play/ }).boundingBox())!;
  const replay = (await dialog.getByRole("button", { name: /Replay/ }).boundingBox())!;
  const close = (await dialog.getByRole("button", { name: "Close", exact: true }).boundingBox())!;
  expect(play.x + play.width).toBeGreaterThan(0);
  expect(replay.y + replay.height).toBeLessThanOrEqual(close.y);
  await page.keyboard.press("Escape");
  await expect(expand).toBeFocused();
  await noSpill(page);
});

for (const [width, height] of [[390,844], [844,390], [1440,900]]) {
  test(`portable interaction and form states at ${width}×${height}`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height });
    let requests = 0;
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    await page.route("**/*", async route => {
      const request = route.request();
      if (request.method() === "GET" && request.url().startsWith(baseURL + "/")) return route.continue();
      if (request.method() !== "POST" || request.url() !== "https://api.web3forms.com/submit") return route.abort();
      requests++;
      await pending;
      return route.fulfill({ json: { success: true } });
    });
    await enter(page, "/#home", "/Home");
    await expect(page.locator("#splash")).toBeHidden();
    await page.locator('#home a[href="/#projects"]').click();
    await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
    await expect(page.locator("#project-inventory-api")).toHaveAttribute("aria-selected", "true");
    await page.locator("#project-nexchat").click();
    await expect(page).toHaveURL(/project=nexchat/);
    await page.reload();
    await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
    await page.locator("#project-inventory-api").click();
    const expand = page.getByRole("button", { name: "Expand", exact: true });
    await expand.press("Enter");
    await expect(page.getByRole("dialog")).toHaveAccessibleName(/Inventory API/);
    await page.keyboard.press("Escape");
    await expect(expand).toBeFocused();
    await page.locator('a[href^="/projects/inventory-api/"]').click();
    await expect(page.locator("article[data-study] h1")).toHaveText("Inventory API.");
    await page.goBack();
    await expect(page.locator("#project-inventory-api")).toHaveAttribute("aria-selected", "true");
    await enter(page, "/#contact", "/Contact");
    const summary = page.locator("#contact summary");
    await summary.press("Enter");
    const name = page.locator("#contact [name=name]");
    await expect(name).toBeFocused();
    const send = page.locator("#contact form button[type=submit]");
    await expect(send).toBeEnabled();
    await send.press("Enter");
    await expect(name).toHaveAccessibleDescription(contact.form.fields[0].missing);
    expect(requests).toBe(0);
    await name.fill("Test Visitor");
    await page.locator("#contact [name=email]").fill("visitor@example.org");
    await page.locator("#contact [name=message]").fill("Mock only");
    await page.keyboard.press("Escape");
    await expect(summary).toBeFocused();
    await summary.press("Enter");
    await expect(name).toHaveValue("Test Visitor");
    await send.press("Enter");
    await expect(send).toBeDisabled();
    await expect(page.locator("#contact [role=status]")).toHaveText(contact.form.feedback.pending);
    release();
    await expect(page.locator("#contact [role=status]")).toHaveText(contact.form.feedback.success);
    await expect(name).toHaveValue("");
    expect(requests).toBe(1);
    await noSpill(page);
  });
}
