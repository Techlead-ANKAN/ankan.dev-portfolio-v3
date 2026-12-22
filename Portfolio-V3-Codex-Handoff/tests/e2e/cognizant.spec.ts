import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { experiences } from "../../src/content/experience";
import { site } from "../../src/content/site";

const route = "/experience/cognizant/";
const job = experiences.find(job => job.slug === "cognizant")!;
const study = job.study!;
const media = study.media!;
const control = (page: Page) => page.locator("#study-motion");
const current = (page: Page) => page.locator("nav [aria-current]");
const videos = (page: Page) => page.locator("#experience button video, article[data-study] button video");
const times = (page: Page) => videos(page).evaluateAll(nodes => nodes.map(node => (node as HTMLVideoElement).currentTime));

test("direct entry, static HTML, reload, metadata and unpublished routes", async ({ page }) => {
  const response = await page.goto(route);
  expect(response?.status()).toBe(200);
  expect(await response!.text()).toBe(readFileSync("out/experience/cognizant/index.html", "utf8"));
  for (const slug of ["wild-by-nature-draft", "missing", "Cognizant-test"]) {
    const missing = await page.request.get(`/experience/${slug}/`);
    expect(missing.status()).toBe(404);
    expect(await missing.text()).not.toContain('id="home"');
  }
  await page.reload();
  await expect(page).toHaveTitle(/Insurance claims.*Cognizant.*Ankan/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Insurance claims.");
  await expect(page.getByTitle(job.period!)).toContainText("Apr – Jul 2026");
  await expect(page.getByText(job.role, { exact: true })).toBeVisible();
  await expect(page.locator("article")).toContainText(job.summary);
  await expect(page.locator("article")).toContainText(study.verification!);
  await expect(page.locator("section h2")).toHaveText(study.sections.map(s => s.title));
  await expect(page.locator("section p")).toHaveText(study.sections.map(s => s.caption ?? s.text));
  await expect(current(page)).toHaveText("/Experience");
  await expect(page.locator("nav a")).toHaveCount(4);
  await expect(page.locator("nav [aria-disabled]")).toHaveCount(2);
});

test("keyboard opens the study independently, Back, Forward and native return restore Experience", async ({ page }) => {
  await page.goto("/#experience");
  const link = page.locator('#experience a[href="/experience/cognizant/"]');
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(route);
  await page.goBack();
  await expect(page).toHaveURL("/#experience");
  await expect(current(page)).toHaveText("/Experience");
  await page.goForward();
  await expect(page).toHaveURL(route);
  await expect(current(page)).toHaveText("/Experience");
  const back = page.getByRole("link", { name: site.labels.backExperience });
  await back.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#experience")).toBeFocused();
  await expect(page.locator("#experience")).toHaveCSS("outline-style", "none");
  await expect(current(page)).toHaveText("/Experience");
  await expect.poll(() => times(page)).toHaveLength(2);
  await expect.poll(async () => Math.min(...await times(page))).toBeGreaterThan(0.2);
});

test("the study ruler returns to all implemented sections with the correct marker", async ({ page }) => {
  for (const id of ["home", "about", "experience", "projects"]) {
    await page.goto(route);
    await page.locator(`nav a[href="/#${id}"]`).click();
    await expect(page).toHaveURL("/#" + id);
    await expect(current(page)).toHaveAttribute("href", "/#" + id);
    await expect.poll(async () => Math.abs((await page.locator("#" + id).boundingBox())!.y)).toBeLessThan(1);
  }
});

test("only overview requests precede entry and only the detail video runs on the study", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", req => {
    const src = new URL(req.url()).pathname;
    if (/\.(mp4|webp)$/.test(src)) requests.push(src);
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(requests).toEqual([]);
  await page.locator('nav a[href="/#experience"]').click();
  await expect.poll(async () => Math.min(...await times(page))).toBeGreaterThan(0.15);
  const start = await times(page);
  expect(start).toHaveLength(2);
  await expect.poll(async () => (await times(page)).every((t, i) => t > start[i] + 0.25)).toBe(true);
  expect(requests.every(path => path.startsWith("/media/Experience-"))).toBe(true);
  await expect(current(page)).toHaveText("/Experience");
  await expect(page.locator('#experience a[href="/experience/cognizant/"]')).toBeInViewport();
  requests.length = 0;
  await page.locator('#experience a[href="/experience/cognizant/"]').click();
  await expect(control(page)).toHaveAccessibleName(/Pause.*Claim routing/);
  const clip = videos(page);
  await expect(clip).toHaveCount(1);
  await expect(clip).toHaveAttribute("src", media.src);
  for (const name of ["loop", "muted", "playsInline"]) await expect(clip).toHaveJSProperty(name, true);
  await expect(clip).toHaveJSProperty("duration", 21);
  const first = (await times(page))[0];
  await expect.poll(async () => (await times(page))[0]).toBeGreaterThan(first + 0.3);
  expect(requests).toContain(media.src);
  expect(requests.every(path => path.startsWith("/media/Cognizant-Claim-Routing."))).toBe(true);
  await control(page).press("Space");
  await expect(clip).toHaveJSProperty("paused", true);
  await expect(control(page)).toHaveAccessibleName(/Play.*Claim routing/);
  const paused = (await times(page))[0];
  await control(page).press("Enter");
  await expect(control(page)).toHaveAccessibleName(/Pause.*Claim routing/);
  await expect.poll(async () => (await times(page))[0]).toBeGreaterThan(paused + 0.2);
});

test("scroll suspension, eligible restart and deliberate pause persist independently of visibility", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.goto(route);
  const clip = videos(page);
  await control(page).scrollIntoViewIfNeeded();
  await expect(control(page)).toHaveAccessibleName(/Pause/);
  const leave = async () => {
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(clip).not.toBeInViewport();
    await expect(clip).toHaveJSProperty("paused", true);
  };
  await leave();
  await control(page).scrollIntoViewIfNeeded();
  await expect(control(page)).toHaveAccessibleName(/Pause/);
  await control(page).click();
  await expect(control(page)).toHaveAccessibleName(/Play/);
  await leave();
  await control(page).scrollIntoViewIfNeeded();
  await expect(clip).toHaveJSProperty("paused", true);
  await control(page).click();
  await expect(clip).toHaveJSProperty("paused", false);
});

test("autoplay rejection leaves a keyboard retry", async ({ page }) => {
  await page.addInitScript(() => {
    const native = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      HTMLMediaElement.prototype.play = native;
      return Promise.reject(new DOMException("Denied", "NotAllowedError"));
    };
  });
  await page.goto(route);
  await expect(control(page)).toHaveAttribute("data-prompt", "true");
  await expect(control(page)).toHaveAccessibleName(/Play/);
  await expect(videos(page)).toHaveAttribute("poster", media.src.replace(".mp4", ".webp"));
  await control(page).press("Enter");
  await expect(control(page)).toHaveAccessibleName(/Pause/);
});

test("a missing video keeps the workflow and accessible fallback", async ({ page }) => {
  await page.route("**" + media.src, route => route.abort());
  await page.goto(route);
  await expect(control(page)).toBeDisabled();
  await expect(page.getByRole("status")).toContainText(media.description);
  await expect(page.locator("section").first()).toContainText("₹1,00,000");
  await expect(page.locator("section").nth(1)).toContainText("corrects and resubmits");
});

test.describe("mobile interaction", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  test("touch entry, motion opt-in, vertical branches, correction and return", async ({ page }) => {
    await page.goto("/#experience");
    await page.locator('#experience a[href="/experience/cognizant/"]').tap();
    await expect(page).toHaveURL(route);
    const clip = videos(page);
    await expect(clip).toHaveAttribute("poster", /Claim-Routing.webp/);
    await expect(clip).not.toHaveAttribute("src");
    await expect(page.getByText("Correct and resubmit", { exact: true })).toBeVisible();
    await control(page).tap();
    await expect(control(page)).toHaveAccessibleName(/Pause/);
    await expect.poll(async () => (await times(page))[0]).toBeGreaterThan(0.2);
    await control(page).tap();
    await expect(clip).toHaveJSProperty("paused", true);
    for (const [second, step] of [[4.4, "Adjuster approval"], [9.2, "Manager review"],
      [14.45, "Correct and resubmit"], [16, "Adjuster review"], [20.5, "Resolved after approval"]] as const) {
      await clip.evaluate((node, t) => { (node as HTMLVideoElement).currentTime = t; }, second);
      await expect(page.locator("[data-current=true]")).toHaveText(step);
    }
    await page.locator("article a").tap();
    await expect(page.locator("#experience")).toBeFocused();
  });
});

test.describe("static reading", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("the export exposes both branches, correction, poster and anchors before hydration", async ({ page }) => {
    await page.goto("/#experience");
    await page.locator('#experience a[href="/experience/cognizant/"]').click();
    await expect(page.locator("h1")).toHaveText("Insurance claims.");
    await expect(current(page)).toHaveText("/Experience");
    await expect(page.locator("article")).toContainText("Adjusters can approve up to ₹1,00,000");
    await expect(page.locator("article")).toContainText("Larger claims also need a manager");
    await expect(page.locator("article")).toContainText("corrects and resubmits");
    await expect(page.locator("noscript video")).toBeVisible();
    await page.locator("article a").click();
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience h2")).toBeInViewport();
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [412, 924], [768, 1024], [1024, 768], [1280, 720],
  [1366, 768], [1440, 700], [1440, 900], [1536, 730], [1920, 1080], [2560, 1440], [390, 1360],
]) {
  test(`study reflow, keyboard clearance and ruler at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await expect(current(page)).toHaveText("/Experience");
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().toJSON();
      return {
        viewport: [innerWidth, innerHeight, devicePixelRatio, visualViewport?.scale],
        width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
        frame: box("figure"), text: box("article div"), h1: box("h1"),
        notes: box("article section"), nav: box("nav"), back: box("article a"),
        inter: Array.from(document.fonts).some(f => f.family.includes("Inter") && f.status === "loaded"),
      };
    });
    expect(layout.viewport).toEqual([width, height, 1, 1]);
    expect(layout.width).toEqual(width);
    expect(layout.inter).toBe(true);
    expect(layout.back.height).toBeGreaterThanOrEqual(44);
    expect(layout.back.bottom).toBeLessThan(layout.h1.top);
    expect(layout.frame.bottom).toBeLessThan(layout.notes.top);
    expect(layout.text.bottom).toBeLessThan(layout.notes.top);
    expect(layout.frame.right).toBeLessThan(width);
    if (width >= 768) expect(layout.frame.width / layout.frame.height).toBeCloseTo(1296 / 766, 2);
    else await expect(page.getByText("Example claim")).toBeVisible();
    if (width >= 1024) expect(layout.text.right).toBeLessThan(layout.frame.left);
    else expect(layout.text.bottom).toBeLessThan(layout.frame.top);
    if (width >= 1024 || height === 1360) expect(layout.height).toBe(height);
    if (width === 390 && height === 844) expect(layout.height).toBeGreaterThan(height);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.locator("article a")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(control(page)).toBeFocused();
    await expect(control(page)).toHaveCSS("outline-style", "solid");
    await expect.poll(() => control(page).evaluate(el => el.getBoundingClientRect().bottom))
      .toBeLessThanOrEqual(layout.nav.top - 6);
    await page.keyboard.press("End");
    await expect.poll(() => page.locator("section p").last().evaluate(el => el.getBoundingClientRect().bottom))
      .toBeLessThan(layout.nav.top - 15);
  });
}

test("mobile safe areas leave the return link and final study note clear", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 32, bottom: 34 } });
  await page.goto(route);
  await page.evaluate(() => document.fonts.ready);
  expect((await page.locator("article a").boundingBox())!.y).toBeGreaterThanOrEqual(32);
  const ruler = (await page.locator("nav").boundingBox())!;
  expect(ruler.height).toBe(125);
  await page.keyboard.press("End");
  await expect.poll(() => page.locator("section p").last().evaluate(el => el.getBoundingClientRect().bottom))
    .toBeLessThan(ruler.y - 15);
});
