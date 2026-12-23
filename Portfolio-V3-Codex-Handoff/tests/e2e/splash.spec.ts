import { expect, test, type Page } from "@playwright/test";
import { site } from "../../src/content/site";

const splash = (page: Page) => page.locator("#splash");
const mark = (page: Page) => page.locator("#splash > div");
const active = (page: Page) => page.locator("nav [aria-current]");

test("the intro follows the supplied stroke, mask, landing and 1.65s exit timeline", async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener("animationend", event => {
      if ((event.target as Element).id === "splash" && !event.pseudoElement) {
        performance.mark("intro-end", { detail: event.elapsedTime });
      }
    });
  });
  await page.goto("/");
  await expect(splash(page)).toBeVisible();
  await expect(mark(page)).toHaveText(site.splashWord);
  const timeline = await splash(page).evaluate(node =>
    node.getAnimations({ subtree: true }).map(animation => {
      const timing = animation.effect!.getComputedTiming();
      // Chromium can report a computed end of 300.00000000000006 ms.
      return [timing.delay, timing.duration, Number(Number(timing.endTime).toFixed(9))];
    }));
  expect(timeline).toContainEqual([25, 275, 300]);
  expect(timeline).toContainEqual([130, 300, 430]);
  for (let i = 0; i < 5; i++) {
    expect(timeline).toContainEqual([320 + 64 * i, 370, 690 + 64 * i]);
  }
  expect(timeline).toContainEqual([840, 260, 1100]);
  expect(timeline).toContainEqual([1270, 380, 1650]);
  expect(Math.max(...timeline.map(t => Number(t[2])))).toBe(1650);
  await expect(splash(page)).toBeHidden();
  // The CSS visibility step can precede dispatch of the completion event.
  await expect(splash(page)).toHaveJSProperty("hidden", true);
  // Firefox represents the elapsed event time as a 32-bit float.
  expect(await page.evaluate(() =>
    Number(Number((performance.getEntriesByName("intro-end")[0] as PerformanceMark)?.detail).toFixed(6)))).toBe(1.65);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("fresh tab, early reload, fragments, project query and study return share the right session", async ({ page, context }) => {
  await page.goto("/?project=nexchat#projects");
  await expect(splash(page)).toBeVisible();
  await page.reload();
  await expect(splash(page)).toBeHidden();
  await expect(active(page)).toHaveText("/Projects");
  await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
  await page.locator('nav a[href$="#about"]').click();
  await expect(page).toHaveURL("/?project=nexchat#about");
  await expect(splash(page)).toBeHidden();
  await page.goBack();
  await expect(active(page)).toHaveText("/Projects");
  await page.goto("/projects/inventory-api/");
  await expect(splash(page)).toBeHidden();
  await page.goBack();
  await expect(splash(page)).toBeHidden();
  await expect(page.locator("#project-nexchat")).toHaveAttribute("aria-selected", "true");
  const second = await context.newPage();
  await second.goto("/#contact");
  await expect(splash(second)).toBeVisible();
  await expect(active(second)).toHaveText("/Contact");
  await second.close();
});

for (const route of ["/experience/cognizant/", "/experience/wild-by-nature/", "/projects/inventory-api/"]) {
  test(`first entry stays on ${route} after the dissolve`, async ({ page }) => {
    await page.goto(route);
    await expect(splash(page)).toBeVisible();
    await expect(splash(page)).toBeHidden();
    await expect(page).toHaveURL(route);
    await expect(page.locator("main h1")).toBeVisible();
    await page.locator('nav a[href="/#contact"]').click();
    await expect(active(page)).toHaveText("/Contact");
    await expect(splash(page)).toBeHidden();
  });
}

test("decoration never takes focus or captures input and Tab reveals the skip link", async ({ page }) => {
  await page.goto("/");
  const layer = splash(page);
  await expect(layer).toBeVisible();
  await expect(layer).toHaveAttribute("aria-hidden", "true");
  await expect(layer).toHaveCSS("pointer-events", "none");
  await expect(layer.locator("a,button,[tabindex]")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(layer).toBeHidden();
  await expect(page.getByRole("link", { name: site.labels.skip })).toBeFocused();
});

test("reduced motion on arrival or during playback bypasses the overlay", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  await expect(splash(page)).toBeHidden();
  await expect(active(page)).toHaveText("/Experience");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect(splash(page)).toBeHidden();
  const other = await context.newPage();
  await other.goto("/");
  await expect(splash(other)).toBeVisible();
  await other.emulateMedia({ reducedMotion: "reduce" });
  await expect(splash(other)).toHaveJSProperty("hidden", true);
  await other.close();
});

test("server HTML and skip navigation work without scripting", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    await expect(splash(page)).toBeHidden();
    await expect(page.locator("main h1")).toBeVisible();
    await page.locator('nav a[href$="#about"]').click();
    await expect(page.locator("#about h2")).toBeInViewport();
  } finally {
    await page.close();
  }
});

for (const operation of ["getItem", "setItem"]) {
  test(`storage failure in ${operation} leaves direct entry usable`, async ({ page }) => {
    const errors: Error[] = [];
    page.on("pageerror", e => errors.push(e));
    await page.addInitScript(op => {
      Object.defineProperty(Storage.prototype, op, {
        value() { throw new DOMException("Unavailable", "SecurityError"); },
      });
    }, operation);
    await page.goto("/#skills");
    await expect(splash(page)).toBeHidden();
    await expect(active(page)).toHaveText("/Skills");
    expect(errors).toEqual([]);
  });
}

test("a stopped animation cannot strand the visitor", async ({ page }) => {
  await page.goto("/");
  await expect(splash(page)).toBeVisible();
  await splash(page).evaluate(n => n.getAnimations({ subtree: true }).forEach(a => a.pause()));
  await expect(splash(page)).toHaveJSProperty("hidden", true);
  await expect(page.locator("#home h1")).toBeInViewport();
});

test.describe("phone input", () => {
  test.use({ hasTouch: true });
  test("safe insets, landscape changes and touch work without a second intro", async ({ page }) => {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 44, bottom: 20, left: 40, right: 0 } });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const layer = splash(page);
    await expect(layer).toBeVisible();
    await layer.evaluate(n => n.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = 1150; }));
    for (const [width, height] of [[390, 844], [390, 710], [844, 390]]) {
      await page.setViewportSize({ width, height });
      const box = (await mark(page).boundingBox())!;
      expect(Math.abs(box.x + box.width / 2 - width / 2 - 20)).toBeLessThan(1);
      expect(Math.abs(box.y + box.height / 2 - height / 2 - 12)).toBeLessThan(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.touchscreen.tap(20, 20);
    await expect(layer).toBeHidden();
  });
});

const sizes = [[320,640], [390,844], [393,877], [412,924], [390,1180], [390,1360],
  [640,320], [844,390], [768,1024], [1024,768], [1280,720], [1366,768], [1440,700],
  [1440,900], [1536,730], [1920,1080], [2400,1440], [2560,1440]];

for (const [width, height] of sizes) {
  test(`centered splash with stable layout at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const layer = splash(page);
    await expect(layer).toBeVisible();
    await layer.evaluate(n => n.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = 1150; }));
    const box = (await mark(page).boundingBox())!;
    expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThan(1);
    expect(Math.abs(box.y + box.height / 2 - height / 2)).toBeLessThan(1);
    expect(box.width).toBeGreaterThan(width * 0.22);
    expect(box.width).toBeLessThan(width * 0.51);
    expect(box.height).toBeLessThanOrEqual(height / 4);
    const layout = () => page.evaluate(() => [
      document.documentElement.scrollWidth, document.documentElement.scrollHeight,
      document.querySelector("h1")!.getBoundingClientRect().top,
    ]);
    const before = await layout();
    expect(before[0]).toBe(width);
    await page.keyboard.press("Escape");
    await expect(layer).toBeHidden();
    expect(await layout()).toEqual(before);
  });
}
