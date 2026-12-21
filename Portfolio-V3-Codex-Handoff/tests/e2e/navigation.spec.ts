import { expect, test, type Page } from "@playwright/test";
import { site } from "../../src/content/site";
import { home } from "../../src/content/home";

const ruler = (page: Page) => page.getByRole("navigation", { name: site.labels.sections });
const active = (page: Page) => ruler(page).locator('[aria-current="location"]');

// Only the test document gets these sections. The static export stays Home-only.
async function mountSections(page: Page) {
  await page.goto("/");
  await page.evaluate(items => {
    const main = document.querySelector("main")!;
    for (const { id } of items) {
      if (document.getElementById(id)) continue;
      const section = document.createElement("section");
      section.id = id;
      section.style.minHeight = "100svh";
      main.append(section);
    }
  }, site.navigation);
  await expect(ruler(page).getByRole("link")).toHaveCount(site.navigation.length);
}

test("export has one live anchor, five unavailable labels and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const nav = ruler(page);
  await expect(nav.getByRole("listitem")).toHaveText(site.navigation.map(item => item.label));
  await expect(nav.getByRole("link")).toHaveCount(1);
  await expect(active(page)).toHaveAttribute("href", "/#home");
  await expect(nav.locator('[aria-disabled="true"]')).toHaveCount(5);
  await expect(page.locator("main section[id]")).toHaveCount(1);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: home.action.label })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(active(page)).toBeFocused();
  await expect(active(page)).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#home");
  await nav.getByText("/Projects").click();
  await expect(page).toHaveURL("/#home");
});

test("native links, history and scrolling use one current location", async ({ page }) => {
  await mountSections(page);
  const link = (name: string) => ruler(page).getByRole("link", { name });
  await link("/Home").click();
  await link("/Projects").click();
  await expect(page).toHaveURL("/#projects");
  await expect(active(page)).toHaveText("/Projects");
  await expect(page.locator("#projects")).toBeInViewport();
  await page.goBack();
  await expect(active(page)).toHaveText("/Home");
  await page.goForward();
  await expect(active(page)).toHaveText("/Projects");

  const before = await page.evaluate(() => history.length);
  for (const { id, label } of site.navigation) {
    await page.locator("#" + id).evaluate(section => section.scrollIntoView());
    await expect(active(page)).toHaveText(label);
    await expect(active(page)).toBeInViewport({ ratio: 1 });
  }
  await expect(page).toHaveURL("/#projects");
  expect(await page.evaluate(() => history.length)).toBe(before);
});

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test.describe(`touch with ${reducedMotion}`, () => {
    test.use({ reducedMotion, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

    test("marker responds to motion preference", async ({ page }) => {
      await mountSections(page);
      await page.evaluate(() => {
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (...args) {
          if (this.closest("nav")) this.setAttribute("data-animated", "true");
          return animate.apply(this, args);
        };
      });
      await ruler(page).getByText("/Experience").tap();
      await expect(page).toHaveURL("/#experience");
      await expect(active(page)).toHaveText("/Experience");
      const pin = active(page).locator("span");
      if (reducedMotion === "reduce") {
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await expect(pin).not.toHaveAttribute("data-animated");
      } else {
        await expect(pin).toHaveAttribute("data-animated", "true");
      }
      await pin.evaluate(node => Promise.all(node.getAnimations().map(animation => animation.finished)));
      const center = (rect: { x: number; width: number }) => rect.x + rect.width / 2;
      expect(center((await pin.boundingBox())!)).toBeCloseTo(center((await active(page).boundingBox())!), 0);
    });
  });
}

test.describe("static navigation", () => {
  test.use({ javaScriptEnabled: false, hasTouch: true, viewport: { width: 320, height: 640 } });
  test("Home works without hydration at narrow width", async ({ page }) => {
    await page.goto("/");
    await expect(ruler(page).getByRole("link")).toHaveCount(1);
    await active(page).tap();
    await expect(page).toHaveURL("/#home");
    await expect(page.locator("h1")).toBeInViewport();
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 720],
  [1366, 768], [1440, 900], [1920, 1080], [2560, 1440],
]) {
  test(`ruler fits and clears Home at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const nav = ruler(page);
    const bounds = await nav.evaluate(el => {
      const bottom = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().bottom;
      return {
        width: document.documentElement.scrollWidth,
        trackWidth: el.scrollWidth,
        top: el.getBoundingClientRect().top,
        bottom: el.getBoundingClientRect().bottom,
        pageHeight: document.documentElement.scrollHeight,
        contentEnd: Math.max(bottom("figure"), bottom("#home a")),
        rail: el.querySelector("svg")!.getBoundingClientRect().toJSON(),
        targets: Array.from(el.querySelectorAll("li > *"), node => node.getBoundingClientRect().toJSON()),
      };
    });
    expect(bounds.width).toBe(width);
    expect(bounds.trackWidth).toBe(width);
    expect(bounds.top + 0.1).toBeGreaterThanOrEqual(bounds.contentEnd);
    expect(bounds.bottom).toBeCloseTo(bounds.pageHeight, 0);
    expect(bounds.rail.width).toBeGreaterThan(width * 0.85);
    for (const [index, target] of bounds.targets.entries()) {
      expect(target.width).toBeGreaterThanOrEqual(44);
      expect(target.height).toBeGreaterThanOrEqual(44);
      expect(target.left).toBeGreaterThanOrEqual(bounds.targets[index - 1]?.right ?? 0);
      expect(target.right).toBeLessThanOrEqual(width);
      expect(target.bottom).toBeLessThanOrEqual(bounds.bottom);
    }
    const railY = new Map([[390, 761], [1440, 789], [2560, 1262]]).get(width);
    if (railY) expect(Math.abs(bounds.rail.y - railY)).toBeLessThan(1);
  });
}

for (const width of [320, 768]) {
  test(`double text size keeps all destinations reachable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await mountSections(page);
    await page.addStyleTag({ content: "html { font-size: 200% }" });
    await page.evaluate(() => document.fonts.ready);
    const targets = ruler(page).getByRole("link");
    const boxes = await targets.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
    for (const [index, target] of boxes.entries()) {
      expect(target.left).toBeGreaterThanOrEqual(boxes[index - 1]?.right ?? 0);
    }
    await targets.last().focus();
    await expect(targets.last()).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Enter");
    await expect(active(page)).toHaveText("/Contact");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test("a mobile safe area reserves extra space below the ruler", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const client = await page.context().newCDPSession(page);
  const initial = (await ruler(page).boundingBox())!;
  await client.send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom: 34 } });
  await page.evaluate(() => document.fonts.ready);
  const inset = (await ruler(page).boundingBox())!;
  expect(inset.height - initial.height).toBe(34);
  const figure = (await page.locator("figure").boundingBox())!;
  expect(figure.y + figure.height).toBeLessThan(inset.y);
  const target = (await active(page).boundingBox())!;
  expect(target.y + target.height).toBeLessThan(844 - 34);
});
