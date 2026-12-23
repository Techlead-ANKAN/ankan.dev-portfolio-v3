import { expect, test } from "@playwright/test";
import { home } from "../../src/content/home";

const viewports = [
  [320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 720],
  [412, 924], [1366, 768], [1440, 700], [1536, 730], [1440, 900], [1920, 1080], [2560, 1440],
];

const captureNames = new Map([
  [390, "mobile"],
  [1440, "laptop"],
  [2560, "monitor"],
]);

for (const [width, height] of viewports) {
  test(`Home composition at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const section = page.locator("#home");
    const image = section.getByRole("img", { name: home.artwork.alt });
    await expect(image).toBeVisible();
    await image.evaluate(async node => {
      await Promise.all([document.fonts.ready, (node as HTMLImageElement).decode()]);
    });

    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading.locator(":scope > span")).toHaveText(home.nameLines);
    await expect(heading.getByText(".", { exact: true })).toHaveCSS("color", "rgb(255, 87, 25)");
    await expect(section.getByText(home.eyebrow, { exact: true })).toHaveCSS("text-transform", "uppercase");
    await expect(section.getByText(home.intro, { exact: true })).toBeVisible();
    const action = section.getByRole("link", { name: home.action.label });
    await expect(action).toHaveAttribute("href", home.action.href);
    await expect(action).toBeInViewport({ ratio: 1 });
    await expect(section.getByRole("listitem")).toHaveText(home.layers);

    const layout = await section.evaluate(root => {
      const rect = (selector: string) => root.querySelector(selector)!.getBoundingClientRect();
      const title = root.querySelector("h1")!;
      const lineHeight = parseFloat(getComputedStyle(title).lineHeight);
      return {
        lineCount: rect("h1").height / lineHeight,
        heading: rect("h1").toJSON(),
        intro: rect("h1 + p").toJSON(),
        action: rect("a").toJSON(),
        plates: rect("img").toJSON(),
        labels: Array.from(root.querySelectorAll("li"), item => item.getBoundingClientRect().toJSON()),
        anchors: Array.from(root.querySelectorAll("circle"), dot => dot.getBoundingClientRect().y),
        width: document.documentElement.scrollWidth,
        bottomGap: root.getBoundingClientRect().bottom - rect("img").bottom,
      };
    });

    expect(layout.width).toBe(width);
    expect(layout.lineCount).toBeCloseTo(2, 1);
    expect(layout.action.height).toBeGreaterThanOrEqual(44);
    expect(layout.heading.bottom).toBeLessThan(layout.intro.top);
    expect(layout.intro.bottom).toBeLessThan(layout.action.top);
    expect(layout.plates.left).toBeGreaterThanOrEqual(0);
    expect(layout.plates.right).toBeLessThanOrEqual(width);
    expect(layout.bottomGap).toBeGreaterThanOrEqual(87);
    expect(layout.plates.width / layout.plates.height).toBeCloseTo(800 / 820, 2);
    if (width < 1024) {
      expect(layout.plates.top).toBeGreaterThan(layout.action.bottom);
    } else {
      expect(layout.plates.left).toBeGreaterThan(
        Math.max(layout.heading.right, layout.intro.right, layout.action.right),
      );
    }
    expect(layout.anchors).toHaveLength(4);
    for (const [index, label] of layout.labels.entries()) {
      expect(label.left).toBeGreaterThan(layout.plates.right);
      expect(label.right).toBeLessThanOrEqual(width);
      expect(label.top).toBeGreaterThan(index ? layout.labels[index - 1].bottom : layout.plates.top);
      expect(label.bottom).toBeLessThan(layout.plates.bottom);
      expect(layout.anchors[index]).toBeGreaterThan(label.top);
      expect(layout.anchors[index]).toBeLessThan(label.bottom + layout.plates.height * 0.06);
    }

    const device = height === 700 ? undefined : captureNames.get(width);
    if (device) {
      expect(await page.evaluate(() => [devicePixelRatio, visualViewport?.scale])).toEqual([1, 1]);
      await expect(page.locator("#splash")).toBeHidden();
      await page.screenshot({ path: `artifacts/review/3a/regression/home-${device}-${width}x${height}.png`, fullPage: false });
    }
  });

  test(`stable Home during delayed Inter loading at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.route("**/*.woff2", async route => {
      // Force one fallback-font paint on a cold cache.
      await new Promise(resolve => setTimeout(resolve, 250));
      await route.continue();
    });
    await page.goto("/");
    const result = await page.evaluate(async () => {
      await document.fonts.ready;
      const inter = Array.from(document.fonts).some(
        face => face.family.includes("Inter") && face.status === "loaded",
      );
      const shifts: number[] = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if ("value" in entry) shifts.push(Number(entry.value));
        }
      });
      observer.observe({ type: "layout-shift", buffered: true });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      observer.disconnect();
      return { inter, shifts };
    });
    expect(result.inter).toBe(true);
    expect(result.shifts).toEqual([]);
  });
}

test("keyboard reaches the CTA and keeps its configured fragment", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const link = page.getByRole("link", { name: home.action.label });
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-style", "solid");
  await expect(link).toHaveCSS("outline-color", "rgb(24, 26, 27)");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(home.action.href);
});

test("mobile touch, reduced motion and static markup", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL, viewport: { width: 390, height: 844 }, hasTouch: true,
    isMobile: true, javaScriptEnabled: false, reducedMotion: "reduce",
  });
  try {
    await page.goto("/");
    await expect(page.getByRole("img", { name: home.artwork.alt })).toBeVisible();
    await expect(page.locator("#home figure").getByRole("listitem")).toHaveText(home.layers);
    await expect(page.locator("#home figure")).toHaveCSS("animation-name", "none");
    await page.getByRole("link", { name: home.action.label }).tap();
    await expect(page).toHaveURL(home.action.href);
  } finally {
    await page.close();
  }
});
