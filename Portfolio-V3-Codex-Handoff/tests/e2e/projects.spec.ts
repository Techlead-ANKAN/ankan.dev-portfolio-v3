import { expect, test, type Page } from "@playwright/test";
import { projects, work } from "../../src/content/projects";
import { projectOptions } from "../../src/content/selectors";
import { home } from "../../src/content/home";

const rows = projectOptions(projects);
const inventory = rows.find(item => item.slug === "inventory-api")!;
const panel = (page: Page) => page.locator("#project-panel");
const motion = (page: Page) => page.locator("#project-motion");
const video = (page: Page) => motion(page).locator("video");
const time = (page: Page) => video(page).evaluate(v => (v as HTMLVideoElement).currentTime);
const expand = (page: Page) => page.getByRole("button", { name: "Expand" });
const tab = (page: Page, slug: string) => page.locator("#project-" + slug);

async function verifySelected(page: Page, slug: string) {
  const item = rows.find(row => row.slug === slug)!;
  await expect(page.getByRole("tab", { selected: true })).toHaveText(item.title);
  await expect(panel(page)).toHaveAccessibleName(item.title);
  await expect(panel(page).locator("p")).toHaveText(item.summary);
  await expect(panel(page).locator("li")).toHaveText(item.stack);
  await expect(panel(page).getByRole("link")).toHaveCount(item.links.length + Number(!!item.studyPath));
  const study = panel(page).getByRole("link", { name: "View case study" });
  if (item.studyPath) {
    await expect(study).toHaveAttribute("href", /^\/projects\/inventory-api\/(?:\?|$)/);
  } else {
    await expect(study).toHaveCount(0);
  }
  for (const link of item.links) {
    await expect(panel(page).getByRole("link", { name: link.label })).toHaveAttribute("href", link.url);
  }
  if (!item.preview) {
    await expect(panel(page).locator("figure, video, img, button")).toHaveCount(0);
    await expect(panel(page)).not.toContainText(inventory.summary);
  } else {
    await expect(motion(page)).toHaveAccessibleDescription(item.preview.description);
  }
}

test("Home CTA reaches the live section without preloading Inventory or exposing drafts", async ({ page }) => {
  const downloads: string[] = [];
  page.on("request", request => {
    if (request.url().includes("Inventory-API-Flow")) downloads.push(request.url());
  });
  await page.goto("/?from=home");
  const action = page.getByRole("link", { name: home.action.label });
  await expect(action).toHaveAttribute("href", "/?from=home#projects");
  await expect(action).not.toHaveAttribute("aria-disabled");
  await expect(video(page)).not.toHaveAttribute("src");
  expect(downloads).toEqual([]);
  await action.click();
  await expect(page).toHaveURL("/?from=home#projects");
  await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
  await expect(page.getByRole("tab")).toHaveText(rows.map(row => row.title));
  await verifySelected(page, work.defaultSlug);
  await expect.poll(() => time(page)).toBeGreaterThan(0.15);
  expect((await page.request.get("/projects/inventory-api/")).status()).toBe(200);
  for (const slug of ["task-management-api", "nexchat", "unknown"]) {
    expect((await page.request.get(`/projects/${slug}/`)).status()).toBe(404);
  }
});

test("direct entry, keyboard selection, refresh, Back and Forward retain query state", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  const downloads: string[] = [];
  page.on("request", r => { if (r.url().includes("Inventory-API-Flow")) downloads.push(r.url()); });
  await page.goto("/?ref=keep&project=nexchat#projects");
  await verifySelected(page, "nexchat");
  await page.keyboard.press("Tab");
  await expect(tab(page, "nexchat")).toBeFocused();
  // Reload restores the URL and scroll position but may reset native focus to body.
  await page.reload();
  await verifySelected(page, "nexchat");
  await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
  await tab(page, "nexchat").press("ArrowUp");
  await verifySelected(page, "task-management-api");
  await expect(tab(page, "task-management-api")).toBeFocused();
  await expect(tab(page, "task-management-api")).toHaveCSS("outline-style", "solid");
  await expect(page).toHaveURL("/?ref=keep&project=task-management-api#projects");
  expect(downloads).toEqual([]);
  await page.goBack();
  await verifySelected(page, "nexchat");
  await page.goForward();
  await verifySelected(page, "task-management-api");
  await tab(page, "task-management-api").focus();
  await page.keyboard.press("Home");
  await verifySelected(page, inventory.slug);
  await expect(page).toHaveURL("/?ref=keep&project=inventory-api#projects");
  await page.keyboard.press("End");
  await verifySelected(page, "nexchat");
  await page.keyboard.press("ArrowDown");
  await verifySelected(page, inventory.slug);
  await page.reload();
  await expect.poll(() => time(page)).toBeGreaterThan(0);
  await page.locator("nav").getByText("/Home").click();
  await expect(page).toHaveURL("/?ref=keep&project=inventory-api#home");
  await expect(video(page)).toHaveJSProperty("paused", true);
  const length = await page.evaluate(() => history.length);
  await page.mouse.wheel(0, await page.locator("#projects").evaluate(n => n.getBoundingClientRect().top));
  await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
  expect(await page.evaluate(() => history.length)).toBe(length);
  expect(errors).toEqual([]);
});

test("unknown project falls back and rapid switches retire the actual media nodes", async ({ page }) => {
  await page.goto("/?project=unknown#projects");
  await verifySelected(page, work.defaultSlug);
  await expect.poll(() => time(page)).toBeGreaterThan(0.1);
  for (const slug of ["nexchat", "task-management-api", "nexchat"]) {
    const old = await video(page).elementHandle();
    await tab(page, slug).click();
    await expect.poll(() => old!.evaluate(v => !v.isConnected && (v as HTMLVideoElement).paused)).toBe(true);
    await old!.dispose();
    await verifySelected(page, slug);
    await tab(page, inventory.slug).click();
    await expect(video(page)).toHaveCount(1);
  }
  await expect.poll(() => time(page)).toBeGreaterThan(0.1);
  await expect(page.locator("#experience button video").evaluateAll(nodes =>
    nodes.every(node => (node as HTMLVideoElement).paused))).resolves.toBe(true);
});

test("visibility pauses playback, manual pause survives hiding and replay restarts the clip", async ({ page }) => {
  await page.goto("/#projects");
  const hidden = (value: boolean) => page.evaluate(value => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, value);
  await expect.poll(() => time(page)).toBeGreaterThan(0.2);
  await hidden(true);
  await expect(video(page)).toHaveJSProperty("paused", true);
  await hidden(false);
  await expect(motion(page)).toHaveAccessibleName(/Pause/);
  await motion(page).click();
  await expect(video(page)).toHaveJSProperty("paused", true);
  await video(page).evaluate(v => { (v as HTMLVideoElement).currentTime = 11; });
  await hidden(true);
  await hidden(false);
  await expect(motion(page)).toHaveAccessibleName(/Play/);
  expect(await time(page)).toBeCloseTo(11, 1);
  await page.getByRole("button", { name: /Replay.*Inventory/ }).click();
  await expect.poll(() => time(page)).toBeLessThan(2);
  await expect.poll(() => time(page)).toBeGreaterThan(0.1);
});

test("reduced motion keeps the poster until explicit play", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  await expect(video(page)).toHaveAttribute("poster", "/media/Inventory-API-Flow.webp");
  await expect(video(page)).not.toHaveAttribute("src");
  await expect(video(page)).toHaveJSProperty("paused", true);
  await expand(page).click();
  await expect(video(page)).not.toHaveAttribute("src");
  await motion(page).click();
  await expect.poll(() => time(page)).toBeGreaterThan(0.15);
  await page.keyboard.press("Escape");
  await expect(video(page)).toHaveJSProperty("paused", false);
});

test("blocked autoplay offers manual retry", async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    const attempted = new WeakSet<HTMLMediaElement>();
    HTMLMediaElement.prototype.play = function () {
      if (attempted.has(this)) return play.call(this);
      attempted.add(this);
      return Promise.reject(new DOMException("Blocked", "NotAllowedError"));
    };
  });
  await page.goto("/#projects");
  await expect(video(page)).toHaveAttribute("src", inventory.preview!.src);
  await expect(motion(page)).toHaveAttribute("data-prompt", "true");
  await motion(page).click();
  await expect.poll(() => time(page)).toBeGreaterThan(0.15);
});

test("failed media retains its explanation", async ({ page }) => {
  await page.route("**/Inventory-API-Flow.mp4", route => route.abort());
  await page.goto("/#projects");
  await expect(motion(page)).toBeDisabled();
  await expect(motion(page).locator("[role=status]")).toContainText(inventory.preview!.description);
  await expect(panel(page).getByRole("button", { name: /Replay/ })).toHaveCount(0);
});

test.describe("static Selected Work", () => {
  test.use({ javaScriptEnabled: false });
  test("all visible summaries and stacks remain readable without client code", async ({ page }) => {
    await page.goto("/#projects");
    await expect(page.locator("#projects article h3")).toHaveText(rows.map(row => row.title));
    for (const row of rows) {
      const article = page.locator("#projects article").filter({ hasText: row.title });
      await expect(article.getByText(row.summary)).toBeVisible();
      await expect(article.getByText(row.stack.join(" · "))).toBeVisible();
    }
    await expect(page.getByRole("tablist")).toHaveCount(0);
  });
});

for (const [width, height] of [[390, 844], [1440, 900]]) {
  test.describe(`expanded preview at ${width}px`, () => {
    test.use({ viewport: { width, height }, hasTouch: width === 390 });
    test("same player, running and paused clocks, focus cycle, scroll lock and return", async ({ page }) => {
      await page.goto("/#projects");
      await expect.poll(() => time(page)).toBeGreaterThan(0.25);
      const original = await video(page).elementHandle();
      const before = await time(page);
      const top = await page.evaluate(() => scrollY);
      if (width === 390) await expand(page).tap();
      else await expand(page).click();
      const dialog = page.getByRole("dialog", { name: /Project preview.*Inventory API/ });
      const close = dialog.getByRole("button", { name: "Close" });
      await expect(close).toBeFocused();
      await expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, width, height });
      expect(await original!.evaluate(v => v === document.querySelector('[role=dialog] video'))).toBe(true);
      await expect.poll(() => time(page)).toBeGreaterThan(before + 0.15);
      await page.mouse.wheel(0, -500);
      await page.keyboard.press("Tab");
      await expect(motion(page)).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await expect(close).toBeFocused();
      expect(await page.evaluate(() => scrollY)).toBe(top);
      await page.keyboard.press("Escape");
      await expect(expand(page)).toBeFocused();
      await expect(video(page)).toHaveJSProperty("paused", false);
      await motion(page).click();
      await expect(video(page)).toHaveJSProperty("paused", true);
      const paused = await time(page);
      await expand(page).click();
      await expect(close).toBeFocused();
      expect(await time(page)).toBeCloseTo(paused, 2);
      await close.click();
      await expect(expand(page)).toBeFocused();
      await expect(video(page)).toHaveJSProperty("paused", true);
      expect(await time(page)).toBeCloseTo(paused, 2);
      expect(await page.evaluate(() => scrollY)).toBe(top);
      await original!.dispose();
    });
  });
}

test.describe("phone selection", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("touch updates the panel without moving the list and respects safe areas", async ({ page }) => {
    const client = await page.context().newCDPSession(page);
    await client.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 32, bottom: 34 } });
    await page.goto("/#projects");
    await page.evaluate(() => document.fonts.ready);
    const list = page.getByRole("tablist");
    const top = (await list.boundingBox())!.y;
    for (const slug of ["task-management-api", "nexchat", inventory.slug]) {
      await tab(page, slug).tap();
      await verifySelected(page, slug);
      expect((await list.boundingBox())!.y).toBeCloseTo(top, 0);
    }
    expect((await page.locator("#projects header").boundingBox())!.y).toBeGreaterThanOrEqual(31);
    expect((await page.locator("nav").boundingBox())!.height).toBe(125);
    await expand(page).tap();
    const close = page.getByRole("button", { name: "Close" });
    expect((await close.boundingBox())!.y).toBeGreaterThanOrEqual(32);
    await close.tap();
    await expect(expand(page)).toBeFocused();
  });
});

const sizes = [
  [320, 640], [390, 844], [393, 877], [412, 924], [768, 1024], [1024, 768],
  [1280, 720], [1366, 768], [1440, 700], [1440, 900], [1536, 730], [1920, 1080], [2560, 1440],
];
for (const [width, height] of sizes) {
  test(`Selected Work fit, touch targets and ruler clearance at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/#projects");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("nav [aria-current]")).toHaveText("/Projects");
    await expect(video(page)).toHaveCSS("object-fit", "contain");
    const list = (await page.getByRole("tablist").boundingBox())!;
    const picture = (await video(page).boundingBox())!;
    expect(picture.width / picture.height).toBeCloseTo(1.5, 2);
    if (width < 1024) expect(picture.y).toBeGreaterThan(list.y + list.height);
    else expect(picture.x).toBeGreaterThan(list.x + list.width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    for (const button of await page.locator("#projects button").all()) {
      const box = (await button.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
    if (width === 320) {
      // Projects now has a following section. Reveal its end above the sticky ruler.
      await page.locator("#projects").evaluate(n =>
        window.scrollBy(0, n.getBoundingClientRect().bottom - document.querySelector("nav")!.getBoundingClientRect().top));
    }
    const ruler = (await page.locator("nav").boundingBox())!.y;
    await expect.poll(() => page.locator("#projects button, #project-panel p, #project-panel ul")
      .evaluateAll(nodes => Math.max(...nodes.map(node => node.getBoundingClientRect().bottom))))
      .toBeLessThan(ruler - 15);
    await expand(page).focus();
    expect(await expand(page).evaluate(node => node.getBoundingClientRect().bottom)).toBeLessThan(ruler);
  });
}
