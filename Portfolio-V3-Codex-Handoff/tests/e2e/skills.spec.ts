import { expect, test, type Page } from "@playwright/test";
import { skills } from "../../src/content/skills";

const { flow, controls } = skills;
const active = (page: Page) => page.locator("nav [aria-current]");
const status = (page: Page) => page.locator("#skills [data-panel=backend] p");
const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const current = (page: Page) => page.locator("#skills [data-current=true]");

async function startClock(page: Page) {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.goto("/#skills");
  await expect(control(page, controls.pause)).toBeVisible();
  await page.clock.runFor(200);
  await expect(active(page)).toHaveText("/Skills");
  await control(page, controls.replay).press("Enter");
  await expect(status(page)).toHaveText(flow.backend.waiting);
}

test("direct Skills entry, refresh, keyboard ruler, selection, scroll and history", async ({ page }) => {
  await page.goto("/?project=nexchat#skills");
  await expect(active(page)).toHaveText("/Skills");
  await page.reload();
  await expect(active(page)).toHaveText("/Skills");
  await expect(page.locator("#skills h2")).toBeInViewport();
  const projects = page.locator("nav a").getByText("/Projects");
  await projects.press("Enter");
  await expect(active(page)).toHaveText("/Projects");
  await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
  await projects.focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").getByText("/Skills")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/?project=nexchat#skills");
  await expect(page.locator("#skills")).toBeFocused();
  await page.goBack();
  await expect(active(page)).toHaveText("/Projects");
  await page.goForward();
  await expect(active(page)).toHaveText("/Skills");
  const length = await page.evaluate(() => history.length);
  await page.mouse.wheel(0, -page.viewportSize()!.height);
  await expect(active(page)).toHaveText("/Projects");
  await page.mouse.wheel(0, page.viewportSize()!.height);
  await expect(active(page)).toHaveText("/Skills");
  expect(await page.evaluate(() => history.length)).toBe(length);
  await expect(page.locator("nav [aria-disabled]")).toHaveCount(0);
  await expect(page.locator('nav a[href$="#contact"]')).toHaveText("/Contact");
});

test("orange signals move with the rejected request, correction, validated write and response", async ({ page }) => {
  const writes: string[] = [];
  page.on("request", req => { if (req.method() !== "GET") writes.push(req.url()); });
  await startClock(page);
  const name = page.locator("#skills [data-invalid]");
  const indicator = page.locator("#skills li").filter({ hasText: "FastAPI" }).locator("svg + span");
  const ui = page.locator("#skills [data-panel=frontend] p");
  await page.clock.fastForward(1900);
  await expect(status(page)).toHaveText(flow.backend.routing);
  await expect(name).toHaveText("A");
  await expect(indicator).toHaveCSS("background-color", "rgb(255, 87, 25)");
  const start = (await indicator.boundingBox())!;
  await page.clock.fastForward(400);
  await expect.poll(async () => (await indicator.boundingBox())!.x).toBeGreaterThan(start.x);
  await page.clock.fastForward(3200);
  await expect(current(page)).toHaveText("Validate");
  await expect(status(page)).toHaveText(flow.backend.rejected);
  await expect(ui).toHaveText(flow.frontend.rejected);
  await expect(name).toHaveAttribute("data-invalid", "true");
  await expect(page.locator("#skills [data-panel=backend] li[data-active=true]")).toHaveCount(2);
  await page.clock.fastForward(2100);
  await expect(ui).toHaveText(flow.frontend.editing);
  await expect(name).toHaveText("Ankan");
  await page.clock.fastForward(2400);
  await expect(name).toHaveText(flow.name);
  await expect(current(page)).toHaveText("Route");
  for (const stage of flow.stages.slice(1)) {
    await page.clock.fastForward(1300);
    await expect(current(page)).toHaveText(stage);
    await expect(ui).toHaveText(flow.frontend.sending);
  }
  await page.clock.fastForward(1400);
  await expect(status(page)).toHaveText(flow.backend.saved);
  await expect(ui).toHaveText(flow.frontend.sending);
  await page.clock.fastForward(1100);
  await expect(ui).toHaveText(flow.frontend.saved);
  await expect(page.locator("#skills strong")).toHaveText(flow.frontend.done);
  await page.clock.fastForward(2600);
  await expect(status(page)).toHaveText(flow.backend.waiting);
  expect(writes).toEqual([]);
});

test("keyboard pause survives hiding and scrolling, replay restarts at the initial edit", async ({ page }) => {
  await startClock(page);
  await page.clock.fastForward(5500);
  await expect(status(page)).toHaveText(flow.backend.rejected);
  const hidden = (value: boolean) => page.evaluate(value => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, value);
  // The visibility event queues React work on the message task queue.
  // Drain that queue before fast-forwarding the paused animation clock.
  const flushTasks = () => page.evaluate(() => new Promise<void>(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      channel.port2.close();
      resolve();
    };
    channel.port2.postMessage(null);
  }));
  await hidden(true);
  await flushTasks();
  await page.clock.runFor(100);
  await page.clock.fastForward(8000);
  await expect(status(page)).toHaveText(flow.backend.rejected);
  await hidden(false);
  await flushTasks();
  await page.clock.runFor(100);
  await flushTasks();
  await page.clock.fastForward(5000);
  await expect(status(page)).toHaveText(flow.backend.routing);
  const scroll = async (id: string) => {
    await page.locator(id).evaluate(n => n.scrollIntoView());
    await page.clock.runFor(200);
    await expect(page.locator(id)).toBeInViewport();
    await flushTasks();
  };
  await scroll("#home");
  await expect(page.locator("#skills")).not.toBeInViewport();
  await page.clock.fastForward(6000);
  await expect(status(page)).toHaveText(flow.backend.routing);
  await scroll("#skills");
  await page.clock.fastForward(3200);
  await expect(status(page)).toHaveText(flow.backend.writing);
  await control(page, controls.pause).press("Space");
  await expect(control(page, controls.play)).toBeFocused();
  await scroll("#home");
  await scroll("#skills");
  await page.clock.fastForward(7000);
  await expect(status(page)).toHaveText(flow.backend.writing);
  await control(page, controls.replay).press("Enter");
  await expect(status(page)).toHaveText(flow.backend.waiting);
  await expect(control(page, controls.pause)).toBeVisible();
});

test("Skills playback is independent of concurrent employer previews and Selected Work", async ({ page }) => {
  await page.goto("/#skills");
  await control(page, controls.pause).click();
  for (const [id, count] of [["experience", 2], ["projects", 1]] as const) {
    await page.locator(`nav a[href="/#${id}"]`).click();
    const videos = page.locator(`#${id} video`);
    await expect(videos).toHaveCount(count);
    await expect.poll(() => videos.evaluateAll(nodes =>
      (nodes as HTMLVideoElement[]).every(v => !v.paused && v.currentTime > 0))).toBe(true);
    await page.locator('nav a[href="/#skills"]').click();
    await expect(control(page, controls.play)).toBeVisible();
    await expect.poll(() => videos.evaluateAll(nodes =>
      (nodes as HTMLVideoElement[]).every(v => v.paused))).toBe(true);
  }
});

test.describe("mobile reduced motion", () => {
  test.use({ isMobile: true, hasTouch: true, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });

  test("touch opens a static result with both outcomes, play is opt-in", async ({ page }) => {
    await page.goto("/");
    await page.locator('nav a[href="/#skills"]').tap();
    await expect(active(page)).toHaveText("/Skills");
    await expect(page.getByText(flow.description)).toBeVisible();
    await expect(status(page)).toHaveText(flow.backend.saved);
    await expect(page.locator("#skills [aria-live]")).toHaveCount(0);
    await control(page, controls.play).tap();
    await expect(status(page)).toHaveText(flow.backend.waiting);
    await control(page, controls.pause).tap();
    await expect(control(page, controls.play)).toBeVisible();
    await control(page, controls.replay).tap();
    await expect(control(page, controls.pause)).toBeVisible();
  });
});

test.describe("static Skills", () => {
  test.use({ javaScriptEnabled: false });
  test("no script still exposes the stack, both outcomes, success and native links", async ({ page }) => {
    await page.goto("/#skills");
    await expect(page.locator("#skills h2")).toBeInViewport();
    await expect(page.locator("#skills li")).toHaveCount(skills.groups.flatMap(g => g.items).length);
    await expect(page.locator("#skills button, #skills video, #skills input")).toHaveCount(0);
    await expect(page.getByText(flow.description)).toBeVisible();
    await expect(status(page)).toHaveText(flow.backend.saved);
    await page.locator('nav a[href="/#projects"]').click();
    await expect(page.locator("#projects h2")).toBeInViewport();
  });
});

const sizes = [[320,640], [390,844], [390,1180], [390,1360], [393,877], [412,924], [768,1024], [1024,768], [1280,720], [1366,768], [1440,700], [1440,900], [1536,730], [1920,1080], [2560,1440]];

for (const [width, height] of sizes) {
  test(`Skills legibility, controls, ruler clearance and reflow at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/#skills");
    await page.evaluate(() => document.fonts.ready);
    await expect(active(page)).toHaveText("/Skills");
    await expect(page.locator("#skills h2")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#skills li > span:first-child")).toHaveText(skills.groups.flatMap(g => g.items));
    const desktop = width >= 1024;
    await expect(page.locator("#skills li svg:visible")).toHaveCount(desktop ? 8 : 0);
    const bounds = await page.evaluate(() => {
      const labels = Array.from(document.querySelectorAll("#skills [data-current]"), node => {
        const range = document.createRange();
        range.selectNodeContents(node);
        const rect = range.getBoundingClientRect();
        return { lines: range.getClientRects().length, left: rect.left, right: rect.right, bottom: rect.bottom };
      });
      return {
        labels, overflow: document.documentElement.scrollWidth - innerWidth,
        divider: document.querySelector("#skills [data-panel=backend] p")!.getBoundingClientRect().top,
        ruler: document.querySelector("nav")!.getBoundingClientRect().top,
      };
    });
    expect(bounds.overflow).toBe(0);
    expect(bounds.labels).toHaveLength(5);
    bounds.labels.forEach(({ lines, left, right, bottom }, i) => {
      expect(lines).toBe(1);
      expect(left).toBeGreaterThan(bounds.labels[i - 1]?.right ?? 0);
      expect(right).toBeLessThan(width);
      expect(bottom).toBeLessThan(bounds.divider);
    });
    for (const button of await page.locator("#skills button").all()) {
      await button.focus();
      const box = (await button.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      expect(box.y + box.height).toBeLessThan(bounds.ruler);
    }
    if (width === 320) {
      // Skills now precedes Contact. Reveal the end of Skills above the ruler.
      await page.locator("#skills").evaluate(n =>
        window.scrollBy(0, n.getBoundingClientRect().bottom - document.querySelector("nav")!.getBoundingClientRect().top));
    }
    await expect.poll(() => page.locator("#skills [data-panel=frontend]").evaluate(n => n.getBoundingClientRect().bottom))
      .toBeLessThan(bounds.ruler - 15);
  });
}
