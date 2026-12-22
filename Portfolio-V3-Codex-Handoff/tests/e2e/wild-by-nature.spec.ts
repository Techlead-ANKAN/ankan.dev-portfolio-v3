import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { experiences } from "../../src/content/experience";
import { site } from "../../src/content/site";

const route = "/experience/wild-by-nature/";
const entry = experiences.find(item => item.slug === "wild-by-nature")!;
const study = entry.study!;
const media = study.media!;
const card = (page: Page) => page.locator('#experience article[aria-labelledby="company-wild-by-nature"]');
const player = (page: Page) => page.locator("#study-motion");
const time = (page: Page) => player(page).locator("video").evaluate(v => (v as HTMLVideoElement).currentTime);

test("direct static entry, reload, metadata, employer and all four owner sections", async ({ page }) => {
  const response = await page.goto(route);
  expect(response?.status()).toBe(200);
  expect(await response!.text()).toBe(readFileSync("out" + route + "index.html", "utf8"));
  await page.reload();
  await expect(page).toHaveTitle(/E-commerce Platform Transformation.*Wild By Nature Global Private Limited/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", entry.summary + " " + study.intro);
  await expect(page.locator("h1")).toHaveText(study.title + ".");
  await expect(page.locator("article")).toContainText(study.companyName!);
  await expect(page.getByTitle(entry.period!)).toContainText("Apr – Aug 2025");
  await expect(page.getByText(entry.role, { exact: true })).toBeVisible();
  await expect(page.locator("article")).toContainText(entry.summary);
  await expect(page.locator("section h2")).toHaveText(study.sections.map(s => s.title));
  await expect(page.locator("section p")).toHaveText(study.sections.map(s => s.text));
  await expect(page.locator("nav [aria-current]")).toHaveText("/Experience");
  await expect(page.locator("figcaption")).toHaveText(media.caption!);
  await expect(page.locator("article video")).toHaveCount(1);
  await expect(player(page)).toHaveAccessibleDescription(media.description);
  await expect(player(page).locator("video")).toHaveAttribute("src", media.src);
  await expect.poll(() => time(page)).toBeGreaterThan(0.2);
  await player(page).click();
  await expect(player(page).locator("video")).toHaveJSProperty("paused", true);
  await page.locator('nav a[href="/#projects"]').click();
  await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
});

test("card text and arrow open the same study without taking over the independent preview", async ({ page }) => {
  const detail: string[] = [];
  page.on("request", r => { if (r.url().includes("Mentor-Flow")) detail.push(r.url()); });
  await page.goto("/#experience");
  const row = card(page);
  await expect(row.getByRole("button")).toHaveAccessibleName(/Pause/);
  await row.getByRole("button").click();
  await expect(row.getByRole("button")).toHaveAccessibleName(/Play/);
  await expect(page.locator("#preview-cognizant video")).toHaveJSProperty("paused", false);
  await expect(page).toHaveURL("/#experience");
  expect(detail).toEqual([]);
  await row.getByText(entry.summary).click();
  await expect(page).toHaveURL(route);
  await page.goBack();
  await expect(page).toHaveURL("/#experience");
  await page.goForward();
  await expect(page).toHaveURL(route);
  await page.getByRole("link", { name: site.labels.backExperience }).click();
  await expect(page.locator("#experience")).toBeFocused();
  await expect(page.locator("nav [aria-current]")).toHaveText("/Experience");
  await row.locator("a svg").click();
  await expect(page).toHaveURL(route);
});

test("keyboard entry and reduced-motion playback work independently", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(card(page).getByRole("link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(route);
  const v = player(page).locator("video");
  await expect(v).toHaveAttribute("poster", media.src.replace(".mp4", ".webp"));
  await expect(v).not.toHaveAttribute("src");
  await expect(v).toHaveJSProperty("paused", true);
  await player(page).press("Enter");
  await expect.poll(() => time(page)).toBeGreaterThan(0.1);
  await player(page).press("Space");
  await expect(v).toHaveJSProperty("paused", true);
});

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test("tapping the employer opens the detail with safe areas and a usable return link", async ({ page }) => {
    const client = await page.context().newCDPSession(page);
    await client.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 32, bottom: 34 } });
    await page.goto("/#experience");
    await card(page).getByRole("heading").tap();
    await expect(page).toHaveURL(route);
    const back = page.getByRole("link", { name: site.labels.backExperience });
    expect((await back.boundingBox())!.y).toBeGreaterThanOrEqual(32);
    expect((await page.locator("nav").boundingBox())!.height).toBe(125);
    await back.tap();
    await expect(page).toHaveURL("/#experience");
    await card(page).locator("a svg").tap();
    await expect(page).toHaveURL(route);
  });
});

test.describe("static links", () => {
  test.use({ javaScriptEnabled: false });
  test("Wild By Nature card, poster, copy and return work without script", async ({ page }) => {
    await page.goto("/#experience");
    await card(page).getByRole("link").click();
    await expect(page).toHaveURL(route);
    const poster = page.locator("noscript video");
    await expect(poster).toBeVisible();
    expect((await page.request.get((await poster.getAttribute("poster"))!)).status()).toBe(200);
    await expect(page.locator("section p")).toHaveText(study.sections.map(s => s.text));
    await page.locator("article a").click();
    await expect(page).toHaveURL("/#experience");
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [390, 1360], [412, 924], [768, 1024], [1024, 768],
  [1280, 720], [1366, 768], [1440, 700], [1440, 900], [1536, 730], [1920, 1080], [2560, 1440],
]) {
  test(`Wild By Nature proportions and ruler clearance at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const frame = (await player(page).boundingBox())!;
    const notes = (await page.locator("section").first().boundingBox())!;
    const back = (await page.locator("article a").boundingBox())!;
    const heading = (await page.locator("h1").boundingBox())!;
    const ruler = (await page.locator("nav").boundingBox())!;
    expect(back.height).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(frame.width / frame.height).toBeCloseTo(5 / 3, 2);
    expect(frame.y + frame.height).toBeLessThan(notes.y);
    if (width >= 1024) {
      expect(heading.x + heading.width).toBeLessThan(frame.x);
      expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height);
    } else {
      expect(heading.y + heading.height).toBeLessThan(frame.y);
      expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(height);
    }
    for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
    await expect(player(page)).toBeFocused();
    await expect(player(page)).toHaveCSS("outline-style", "solid");
    await expect.poll(() => player(page).evaluate(el => el.getBoundingClientRect().bottom))
      .toBeLessThanOrEqual(ruler.y - 6);
    await page.keyboard.press("End");
    await expect.poll(() => page.locator("section p").evaluateAll(nodes =>
      Math.max(...nodes.map(node => node.getBoundingClientRect().bottom)))).toBeLessThan(ruler.y - 15);
  });
}
