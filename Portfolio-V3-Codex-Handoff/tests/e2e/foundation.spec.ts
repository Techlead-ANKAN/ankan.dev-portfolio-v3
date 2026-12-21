import { expect, test } from "@playwright/test";
import { site } from "../../src/content/site";

const viewports = [
  { width: 320, height: 640, gutter: 22 },
  { width: 390, height: 844, gutter: 22 },
  { width: 768, height: 1024, gutter: 46 },
  { width: 1024, height: 768, gutter: 62 },
  { width: 1440, height: 900, gutter: 88 },
  { width: 1920, height: 1080, gutter: 118 },
  { width: 2560, height: 1440, gutter: 160 },
];

for (const { width, height, gutter } of viewports) {
  test(`static foundation at ${width}×${height}`, async ({ page, baseURL }) => {
    const errors: string[] = [];
    const fonts: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", response => {
      if (response.status() >= 400) errors.push(response.url());
      if (response.request().resourceType() === "font") fonts.push(response.url());
    });
    page.on("requestfailed", request => errors.push(request.url()));
    await page.setViewportSize({ width, height });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(site.title);
    await expect(page.locator("html")).toHaveAttribute("lang", site.language);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", site.description);
    await expect(page.getByRole("main")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.length).toBeGreaterThan(0);
    for (const font of fonts) expect(new URL(font).origin).toBe(baseURL);

    const metrics = await page.evaluate(() => {
      const rect = document.querySelector("main > div")!.getBoundingClientRect();
      const style = getComputedStyle(document.body);
      return {
        left: rect.left,
        right: innerWidth - rect.right,
        overflow: document.documentElement.scrollWidth - innerWidth,
        background: style.backgroundColor,
        color: style.color,
        size: parseFloat(style.fontSize),
        inter: Array.from(document.fonts).some(
          face => face.family.includes("Inter") && face.status === "loaded",
        ),
      };
    });
    expect(metrics.inter).toBe(true);
    expect(metrics.background).toBe("rgb(244, 245, 243)");
    expect(metrics.color).toBe("rgb(24, 26, 27)");
    expect(Math.abs(metrics.left - gutter)).toBeLessThan(1);
    expect(metrics.right).toBeCloseTo(metrics.left, 1);
    expect(metrics.overflow).toBe(0);
    expect(metrics.size).toBeCloseTo(15 + 0.005 * width, 1);
    expect(errors).toEqual([]);

    if ([390, 1440, 2560].includes(width)) {
      await page.screenshot({ path: `artifacts/review/1a/${width}x${height}.png`, fullPage: true });
    }
  });
}

test("keyboard skip link moves focus to main", async ({ page }) => {
  await page.goto("/");
  const skip = page.getByRole("link", { name: site.labels.skip });
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await expect(skip).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("small screen with reduced motion and double text size", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200% } main { transition: color 1s }" });
  await expect(page.getByRole("main")).toHaveCSS("transition-duration", "0s");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("static HTML contains content without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect((await page.request.get("/unknown-foundation-route/")).status()).toBe(404);
    expect((await page.request.get("/licenses/Inter-OFL.txt")).status()).toBe(200);
  } finally {
    await page.close();
  }
});
