import { expect, test, type Page } from "@playwright/test";

const ids = ["home", "about", "experience", "projects", "skills", "contact"];
const position = (page: Page) => page.evaluate(() => scrollY);
const active = (page: Page) => page.locator("nav [aria-current]");
const layers = (page: Page) => page.locator("[data-sheet]");

async function ready(page: Page) {
  await page.goto("/#about");
  await expect(active(page)).toHaveText("/About");
  await page.goto("/#home");
  await expect(active(page)).toHaveText("/Home");
  await page.evaluate(() => document.fonts.ready);
}

async function move(page: Page, y: number) {
  await page.evaluate(y => {
    window.scrollTo(0, y);
    return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, y);
}

test.use({ viewport: { width: 1440, height: 900 } });

test("all five boundaries retrace the same geometry and marker in both directions", async ({ page }) => {
  await ready(page);
  const historySize = await page.evaluate(() => history.length);
  const tops = await page.locator("main section[id]").evaluateAll(nodes =>
    nodes.map(n => n.getBoundingClientRect().top + scrollY));
  const length = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const i of [0, 1, 2, 3, 4, 4, 3, 2, 1, 0]) {
    const goingBack = await position(page) >= tops[i + 1] - 1;
    for (const progress of goingBack ? [0.75, 0.5, 0.25] : [0.25, 0.5, 0.75]) {
      await move(page, tops[i + 1] - (1 - progress) * 900);
      await expect(page.locator('[data-sheet="front"]')).toHaveId(ids[i + 1]);
      await expect(page.locator('[data-sheet="back"]')).toHaveId(ids[i]);
      await expect(active(page)).toHaveAttribute("href", "/#" + ids[progress > 0.5 ? i + 1 : i]);
      const view = await page.evaluate(({ i, progress }) => {
        const center = (n: Element) => {
          const r = n.getBoundingClientRect();
          return r.left + r.width / 2;
        };
        const links = [...document.querySelectorAll("nav li a")].map(center);
        const pin = center(document.querySelector("nav [aria-current] span")!);
        const front = document.querySelector('[data-sheet="front"] > div')!.getBoundingClientRect();
        const back = document.querySelector('[data-sheet="back"] > div')!.getBoundingClientRect();
        return {
          offset: pin - (links[i] + progress * (links[i + 1] - links[i])),
          edge: front.top - (1 - progress) * document.querySelector("nav")!.getBoundingClientRect().top,
          top: back.top, width: document.documentElement.scrollWidth, length: document.documentElement.scrollHeight,
        };
      }, { i, progress });
      expect(Math.abs(view.offset)).toBeLessThan(1);
      expect(Math.abs(view.edge)).toBeLessThan(1);
      expect(view.top).toBeGreaterThan(0);
      expect(view.width).toBe(1440);
      expect(view.length).toBe(length);
    }
    await move(page, tops[goingBack ? i : i + 1]);
    await expect(layers(page)).toHaveCount(0);
    await expect(page.locator("nav[data-tracking]")).toHaveCount(0);
  }
  expect(await page.evaluate(() => history.length)).toBe(historySize);
  await expect(page).toHaveURL("/#home");
});

test("wheel intent, repeated slow movement, reversal and interruption", async ({ page }) => {
  await ready(page);
  await page.mouse.wheel(0, 28);
  await expect.poll(() => position(page)).toBe(28);
  await page.waitForTimeout(700);
  expect(await position(page)).toBe(28);
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 50);
    await page.waitForTimeout(35);
  }
  await expect.poll(() => position(page)).toBe(900);
  await page.mouse.wheel(0, -450);
  await expect.poll(() => position(page)).toBeLessThan(440);
  await page.mouse.wheel(0, 520);
  await expect.poll(() => position(page)).toBe(900);
  await page.mouse.wheel(0, 350);
  await expect.poll(() => position(page)).toBeGreaterThan(1250);
  await page.mouse.down();
  const paused = await position(page);
  await page.mouse.up();
  expect(paused).toBeLessThan(1800);
  await page.waitForTimeout(650);
  expect(await position(page)).toBe(paused);
  await page.mouse.wheel(0, 180);
  await page.mouse.wheel(0, -220);
  await page.mouse.wheel(0, 240);
  await page.locator('nav a[href="/#contact"]').click();
  await expect(active(page)).toHaveText("/Contact");
  await page.waitForTimeout(700);
  expect(await position(page)).toBe(4500);
  await page.goBack();
  await expect(page).toHaveURL("/#home");
  await page.goForward();
  await expect(active(page)).toHaveText("/Contact");
});

test("long content scrolls fully, resize and motion changes release layers", async ({ page }) => {
  await ready(page);
  await page.locator("#about > div").evaluate(node => { node.style.minHeight = "2000px"; });
  await move(page, 1600);
  await expect(layers(page)).toHaveCount(0);
  const start = await page.locator("#experience").evaluate(n => n.getBoundingClientRect().top + scrollY - innerHeight);
  await move(page, start);
  await expect(layers(page)).toHaveCount(0);
  const gap = await page.evaluate(() => document.querySelector("nav")!.getBoundingClientRect().top -
    document.querySelector("#about")!.getBoundingClientRect().bottom);
  expect(Math.abs(gap)).toBeLessThan(1);
  await move(page, start + 400);
  await expect(layers(page)).toHaveCount(2);
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(layers(page)).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 900 });
  await move(page, 400);
  await expect(layers(page)).toHaveCount(2);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(layers(page)).toHaveCount(0);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => position(page)).toBe(700);
  await page.waitForTimeout(720);
  expect(await position(page)).toBe(700);
  await expect(page.locator("[data-tracking]")).toHaveCount(0);
  await page.keyboard.press("End");
  await expect(active(page)).toHaveText("/Contact");
  await expect.poll(() => page.evaluate(() => Math.abs(document.querySelector("#contact")!.getBoundingClientRect().bottom -
    document.querySelector("nav")!.getBoundingClientRect().top))).toBeLessThan(1);
});

test("native keys, Tab focus and modal isolation remain usable mid-stack", async ({ page }) => {
  await ready(page);
  for (const key of ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", "Shift+Space"]) {
    await page.keyboard.press(key);
    if (["ArrowUp", "PageUp", "Shift+Space"].includes(key)) {
      await expect.poll(() => position(page)).toBe(0);
    } else {
      await expect.poll(() => position(page)).toBeGreaterThan(0);
      await page.waitForTimeout(350);
    }
  }
  await page.keyboard.press("End");
  await expect(active(page)).toHaveText("/Contact");
  await page.keyboard.press("Home");
  await expect.poll(() => position(page)).toBe(0);
  await move(page, 400);
  await page.keyboard.press("Tab");
  await expect(layers(page)).toHaveCount(0);
  await expect(page.locator(":focus-visible")).toBeInViewport();
  await page.mouse.wheel(0, 5);
  await move(page, 2800);
  await expect(layers(page)).toHaveCount(2);
  await page.locator("#projects button[aria-haspopup=dialog]").click();
  await expect(layers(page)).toHaveCount(0);
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await page.getByRole("dialog").boundingBox()).toEqual({ x: 0, y: 0, width: 1440, height: 900 });
  await page.keyboard.press("Escape");
  await expect(page.locator("#projects button[aria-haspopup=dialog]")).toBeFocused();
});

test("touch swipe, orientation and route boundaries", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  const client = await context.newCDPSession(page);
  await client.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  for (const y of [620, 560, 480, 400, 320, 240]) {
    await client.send("Input.dispatchTouchEvent", { type: y === 620 ? "touchStart" : "touchMove", touchPoints: [{ x: 180, y }] });
    await page.waitForTimeout(60);
  }
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect.poll(() => position(page)).toBeGreaterThan(280);
  await expect(layers(page)).toHaveCount(0);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(layers(page)).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 900 });
  await move(page, 440);
  await expect(layers(page)).toHaveCount(2);
  await page.locator('body > a[href="/blog/"]').click();
  await expect(page.locator("nav, [data-stack], [data-sheet]")).toHaveCount(0);
  await page.goBack();
  await expect(page.locator("nav")).toBeVisible();
  for (const url of ["/experience/cognizant/", "/experience/wild-by-nature/", "/projects/inventory-api/"]) {
    await page.goto(url);
    await move(page, 300);
    await expect(page.locator("[data-stack], [data-sheet], [data-tracking]")).toHaveCount(0);
  }
});

test("the short Home clearance never adds a scroll tail", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await ready(page);
  const length = await page.evaluate(() => document.documentElement.scrollHeight);
  await move(page, 240);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(length);
  await move(page, length);
  expect(await position(page)).toBe(length - 568);
  await expect(active(page)).toHaveText("/Contact");
});
