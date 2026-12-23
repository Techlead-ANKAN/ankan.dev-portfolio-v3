import { expect, test, type Page } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProjectLinks } from "../../src/components/ProjectLinks";
import { projects } from "../../src/content/projects";
import { publicLinks, studyMedia } from "../../src/content/selectors";
import { site } from "../../src/content/site";

const route = "/projects/inventory-api/";
const overview = "/?project=inventory-api#projects";
const item = projects.find(row => row.slug === "inventory-api")!;
const study = item.study!;
const media = studyMedia(item)!;
const action = (page: Page) => page.locator("#project-panel").getByRole("link", { name: site.labels.caseStudy });
const current = (page: Page) => page.locator("nav [aria-current]");
const player = (page: Page) => page.locator("article #project-motion");
const video = (page: Page) => player(page).locator("video");
const time = (page: Page) => video(page).evaluate(node => (node as HTMLVideoElement).currentTime);
const back = (page: Page) => page.getByRole("link", { name: site.labels.backProjects });

test("only Inventory is exported with the shared clip, editable notes and project marker", async ({ page }) => {
  const response = await page.goto(route);
  expect(response?.status()).toBe(200);
  expect(await response!.text()).toBe(readFileSync("out" + route + "index.html", "utf8"));
  expect(readdirSync("out/projects", { withFileTypes: true }).filter(f => f.isDirectory()).map(f => f.name))
    .toEqual([item.slug]);
  expect(readdirSync("out/media").filter(file => file.endsWith("Inventory-API-Flow.mp4")))
    .toEqual(["Inventory-API-Flow.mp4"]);
  expect(readFileSync("out" + media.src).equals(readFileSync("public" + item.preview!.src))).toBe(true);
  for (const path of ["/projects/", "/projects/unknown/", "/projects/nexchat/", "/projects/task-management-api/"]) {
    expect((await page.request.get(path)).status()).toBe(404);
  }
  await page.reload();
  await expect(page).toHaveTitle(item.title + " | " + site.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", study.intro);
  await expect(page.locator("h1")).toHaveText(study.title);
  await expect(page.locator("article")).toContainText(study.intro);
  await expect(page.locator("article li")).toHaveText(item.stack);
  await expect(page.locator("section h2")).toHaveText(study.sections.map(row => row.title));
  await expect(page.locator("section p")).toHaveText(study.sections.map(row => row.text));
  await expect(page.locator("article a")).toHaveCount(1 + publicLinks(item.links).length);
  await expect(current(page)).toHaveText("/Projects");
  await expect(current(page)).toHaveAttribute("href", overview);
  await expect(back(page)).toHaveAttribute("href", overview);
  await expect(page.locator("nav a")).toHaveCount(6);
  await expect(page.locator("nav [aria-disabled]")).toHaveCount(0);
});

test("keyboard action, reload, Back, Forward and native return restore the selection and focus", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", err => errors.push(err.message));
  await page.goto("/?ref=keep&project=nexchat#projects");
  await page.locator("#project-inventory-api").click();
  await expect(action(page)).toHaveAttribute("href", route + "?ref=keep");
  await action(page).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(route + "?ref=keep");
  await page.reload();
  await expect(back(page)).toHaveAttribute("href", "/?ref=keep&project=inventory-api#projects");
  await page.goBack();
  await expect(page.getByRole("tab", { selected: true })).toHaveText(item.title);
  await page.goForward();
  await expect(current(page)).toHaveText("/Projects");
  await back(page).press("Enter");
  await expect(page).toHaveURL("/?ref=keep&project=inventory-api#projects");
  await expect(page.locator("#projects")).toBeFocused();
  await expect(current(page)).toHaveText("/Projects");
  await page.keyboard.press("Tab");
  await expect(page.locator("#project-inventory-api")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(action(page)).toHaveCount(0);
  await expect(page).toHaveURL("/?ref=keep&project=task-management-api#projects");
  expect(errors).toEqual([]);
});

test("the study ruler opens every implemented destination with the correct marker", async ({ page }) => {
  for (const id of ["home", "about", "experience", "projects"]) {
    await page.goto(route);
    await page.locator("nav").getByText("/" + id, { exact: false }).click();
    await expect(page).toHaveURL(id === "projects" ? overview : "/#" + id);
    await expect(current(page)).toHaveAttribute("href", id === "projects" ? overview : "/#" + id);
    await expect(page.locator("#" + id)).toBeInViewport();
  }
});

test("all eight combinations of real link components filter invalid fixture destinations", async ({ page }) => {
  const links = ["Source code", "Live demo", "Documentation"].map((label, i) =>
    ({ label, url: "https://example.org/" + i }));
  for (let mask = 0; mask < 8; mask++) {
    const enabled = links.filter((_, i) => mask & (1 << i));
    const html = renderToStaticMarkup(createElement(ProjectLinks, {
      links: [...enabled, { label: "Blank", url: "" }, { label: "Unsafe", url: "http://example.org" }],
      className: "fixture",
    }));
    await page.setContent(html);
    await expect(page.locator(".fixture")).toHaveCount(enabled.length ? 1 : 0);
    await expect(page.getByRole("link")).toHaveText(enabled.map(link => link.label));
    for (const link of enabled) {
      await expect(page.getByRole("link", { name: link.label })).toHaveAttribute("href", link.url);
    }
  }
});

test("the independent diagram plays, loops, suspends when hidden or offscreen and remembers pause", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 520 });
  const requests: string[] = [];
  page.on("request", req => { if (/\.mp4$/.test(req.url())) requests.push(new URL(req.url()).pathname); });
  await page.goto(route);
  await expect(player(page)).toHaveAccessibleDescription(media.description);
  await expect.poll(() => time(page)).toBeGreaterThan(0.15);
  await expect(video(page)).toHaveAttribute("src", item.preview!.src);
  await expect(video(page)).toHaveJSProperty("duration", 20);
  for (const key of ["muted", "loop"]) await expect(video(page)).toHaveJSProperty(key, true);
  await expect(video(page)).toHaveAttribute("playsinline", "");
  if (await video(page).evaluate(node => "playsInline" in node)) {
    await expect(video(page)).toHaveJSProperty("playsInline", true);
  }
  await video(page).evaluate(v => { (v as HTMLVideoElement).currentTime = 19.75; });
  await expect.poll(() => time(page)).toBeLessThan(2);
  const hidden = (value: boolean) => page.evaluate(value => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, value);
  await hidden(true);
  await expect(video(page)).toHaveJSProperty("paused", true);
  await hidden(false);
  await expect(video(page)).toHaveJSProperty("paused", false);
  await page.keyboard.press("End");
  await expect(video(page)).not.toBeInViewport();
  await expect(video(page)).toHaveJSProperty("paused", true);
  await page.keyboard.press("Home");
  await expect(player(page)).toHaveAccessibleName(/Pause/);
  await player(page).click();
  await expect(video(page)).toHaveJSProperty("paused", true);
  const paused = await time(page);
  await page.keyboard.press("End");
  await expect(video(page)).not.toBeInViewport();
  await page.keyboard.press("Home");
  await expect(video(page)).toBeInViewport();
  await expect(video(page)).toHaveJSProperty("paused", true);
  expect(await time(page)).toBeCloseTo(paused, 2);
  // Windows WebKit's native media backend bypasses Playwright's request
  // observer. Verify the actual loaded source; Chromium and Firefox also
  // expose the network request stream.
  await expect(video(page)).toHaveJSProperty("currentSrc", new URL(media.src, page.url()).href);
  if (browserName !== "webkit" || requests.length) {
    expect([...new Set(requests)]).toEqual([media.src]);
  }
});

test("blocked autoplay leaves a usable manual action", async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    const attempts = new WeakSet<HTMLMediaElement>();
    HTMLMediaElement.prototype.play = function () {
      if (attempts.has(this)) return play.call(this);
      attempts.add(this);
      return Promise.reject(new DOMException("Blocked", "NotAllowedError"));
    };
  });
  await page.goto(route);
  await expect(video(page)).toHaveAttribute("src", media.src);
  await expect(player(page)).toHaveAttribute("data-prompt", "true");
  await player(page).click();
  await expect.poll(() => time(page)).toBeGreaterThan(0.1);
});

test("failed video exposes the text equivalent and a dismissible dialog", async ({ page }) => {
  await page.route("**/Inventory-API-Flow.mp4", intercept => intercept.abort());
  await page.goto(route);
  await expect(player(page)).toBeDisabled();
  await expect(player(page).locator("[role=status]")).toContainText(media.description);
  await expect(page.getByRole("button", { name: /Replay/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Expand" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Expand" })).toBeFocused();
});

test.describe("no script", () => {
  test.use({ javaScriptEnabled: false });
  test("static project link, fallback poster, notes and return work before hydration", async ({ page }) => {
    await page.goto("/#projects");
    await page.locator("#projects article").getByRole("link", { name: site.labels.caseStudy }).click();
    await expect(page).toHaveURL(route);
    await expect(current(page)).toHaveText("/Projects");
    await expect(page.locator("article noscript video")).toBeVisible();
    await expect(page.locator("article noscript video")).toHaveAttribute("poster", media.src.replace(".mp4", ".webp"));
    await expect(page.locator("article button:visible")).toHaveCount(0);
    await expect(page.locator("section p")).toHaveText(study.sections.map(row => row.text));
    await back(page).click();
    await expect(page).toHaveURL(overview);
    await expect(page.locator("#projects h2")).toBeInViewport();
  });
});

test.describe("phone", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("touch, safe areas, reduced motion, replay and expansion preserve the media clock", async ({ page }) => {
    const client = await page.context().newCDPSession(page);
    await client.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 32, bottom: 34 } });
    await page.goto("/#projects");
    await action(page).tap();
    await expect(page).toHaveURL(route);
    await expect(video(page)).toHaveAttribute("poster", media.src.replace(".mp4", ".webp"));
    await expect(video(page)).not.toHaveAttribute("src");
    expect((await back(page).boundingBox())!.y).toBeGreaterThanOrEqual(32);
    expect((await page.locator("nav").boundingBox())!.height).toBe(125);
    const expand = page.getByRole("button", { name: "Expand" });
    const replay = page.getByRole("button", { name: /Replay/ });
    const frame = (await video(page).boundingBox())!;
    for (const control of [replay, expand, player(page).locator("span")]) {
      const box = (await control.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(frame.y);
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    await player(page).tap();
    await expect.poll(() => time(page)).toBeGreaterThan(0.25);
    await player(page).tap();
    await expect(video(page)).toHaveJSProperty("paused", true);
    const paused = await time(page);
    await expand.tap();
    const close = page.getByRole("button", { name: "Close" });
    await expect(close).toBeFocused();
    await expect(video(page)).toHaveJSProperty("paused", true);
    expect(await time(page)).toBeCloseTo(paused, 2);
    await close.tap();
    await expect(expand).toBeFocused();
    expect(await time(page)).toBeCloseTo(paused, 2);
    await video(page).evaluate(node => { (node as HTMLVideoElement).currentTime = 14; });
    await replay.tap();
    await expect.poll(() => time(page)).toBeLessThan(2);
    await expect.poll(() => time(page)).toBeGreaterThan(0.1);
    await expand.tap();
    const atOpen = await time(page);
    await expect.poll(() => time(page)).toBeGreaterThan(atOpen + 0.15);
    await page.keyboard.press("Escape");
    await expect(expand).toBeFocused();
    await expect(video(page)).toHaveJSProperty("paused", false);
    await back(page).tap();
    await expect(page).toHaveURL(overview);
    await expect(page.getByRole("tab", { selected: true })).toHaveText(item.title);
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [390, 1180], [390, 1360], [393, 877], [412, 924], [768, 1024],
  [1024, 768], [1280, 720], [1366, 768], [1440, 700], [1440, 900], [1536, 730],
  [1920, 1080], [2560, 1440],
]) {
  test(`Inventory layout, keyboard controls and ruler clearance at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await expect(current(page)).toHaveText("/Projects");
    const frame = (await video(page).boundingBox())!;
    const heading = (await page.locator("h1").boundingBox())!;
    const notes = (await page.locator("section").first().boundingBox())!;
    const ruler = (await page.locator("nav").boundingBox())!;
    const full = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(frame.width / frame.height).toBeCloseTo(1.5, 2);
    await expect(video(page)).toHaveCSS("object-fit", "contain");
    expect(frame.y + frame.height).toBeLessThan(notes.y);
    if (width >= 1024) {
      expect(heading.x + heading.width).toBeLessThan(frame.x);
      expect(full).toBe(height);
    } else {
      expect(heading.y + heading.height).toBeLessThan(frame.y);
      if (height < 1180) expect(full).toBeGreaterThan(height);
    }
    await page.keyboard.press("Tab");
    for (const control of [back(page), player(page), page.getByRole("button", { name: /Replay/ }),
      page.getByRole("button", { name: "Expand" })]) {
      await page.keyboard.press("Tab");
      await expect(control).toBeFocused();
      await expect(control).toHaveCSS("outline-style", "solid");
      await expect(control).toHaveCSS("opacity", "1");
      await expect.poll(() => control.evaluate(node => node.getBoundingClientRect().bottom)).toBeLessThan(ruler.y);
    }
    await page.keyboard.press("End");
    await expect.poll(() => page.locator("section p").evaluateAll(nodes =>
      Math.max(...nodes.map(node => node.getBoundingClientRect().bottom)))).toBeLessThan(ruler.y - 15);
  });
}
