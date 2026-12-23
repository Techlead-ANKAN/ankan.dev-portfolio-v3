import { expect, test } from "@playwright/test";
import { about } from "../../src/content/about";

const primary = new Map([
  [390, { name: "mobile", frame: [24, 26, 342, 217], pin: 87 }],
  [1440, { name: "laptop", frame: [130, 122, 493, 534], pin: 378 }],
  [2560, { name: "monitor", frame: [260, 158, 861, 933], pin: 672 }],
]);

test("the exported About section is readable without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    const requests: string[] = [];
    page.on("request", request => requests.push(new URL(request.url()).pathname));
    const response = await page.goto("/#about");
    expect(response?.status()).toBe(200);
    const section = page.getByRole("region", { name: about.heading });
    await expect(section).toHaveAttribute("id", "about");
    await expect(page.locator("#home + #about")).toHaveCount(1);
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(about.heading);
    await expect(section.locator("h2 span")).toHaveCSS("color", "rgb(255, 87, 25)");
    await expect(section.locator("p")).toHaveText([about.eyebrow, ...about.paragraphs]);
    await expect(section.locator("figcaption")).toHaveText(about.location);
    await expect(section.locator("dt")).toHaveText(about.education.map(entry => entry.award));
    await expect(section.locator("dd")).toHaveText(about.education.map(entry => entry.school));
    const image = section.getByRole("img");
    if (about.photo.available) {
      await expect(image).toHaveAccessibleName(about.photo.alt);
      await image.evaluate(node => (node as HTMLImageElement).decode());
    } else {
      await expect(image).toHaveAccessibleName(`${about.photo.placeholder} — ${about.photo.alt}`);
      await expect(image).toHaveText(about.photo.placeholder);
      await expect(image).toBeVisible();
      expect(requests).not.toContain(about.photo.src);
    }
  } finally {
    await page.close();
  }
});

for (const [width, height] of [
  [320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 720],
  [412, 924], [1366, 768], [1440, 700], [1536, 730], [1440, 900], [1920, 1080], [2560, 1440],
]) {
  test(`About composition and navigation at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/#about");
    const active = page.locator('nav [aria-current="location"]');
    await expect(active).toHaveText("/About");
    await expect(page.locator("#splash")).toBeHidden();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, image => image.decode()));
      await Promise.all(document.getAnimations().map(animation => animation.finished));
    });
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().toJSON();
      const heading = document.querySelector("h2")!;
      return {
        scale: [devicePixelRatio, visualViewport?.scale],
        width: document.documentElement.scrollWidth,
        top: box("#about").top,
        frame: box("#about figure"),
        caption: box("#about figcaption"),
        heading: box("h2"),
        headingLines: box("h2").height / parseFloat(getComputedStyle(heading).lineHeight),
        story: box("#about h2 + div"),
        lines: Array.from(document.querySelectorAll("#about h2 + div p"), p =>
          Math.round(p.getBoundingClientRect().height / parseFloat(getComputedStyle(p).lineHeight))),
        education: box("#about dl"),
        ruler: box("nav"),
        marker: box("nav [aria-current] span"),
      };
    });
    const { frame, caption, heading, story, education, marker, ruler } = layout;
    expect(layout.width).toBe(width);
    expect(Math.abs(layout.top)).toBeLessThan(1);
    expect(layout.headingLines).toBeCloseTo(2, 1);
    expect(caption.left).toBeGreaterThan(frame.left);
    expect(caption.bottom).toBeLessThan(frame.bottom);
    expect(caption.right).toBeLessThan(frame.right);
    expect(heading.bottom).toBeLessThan(story.top);
    expect(story.bottom).toBeLessThan(education.top);
    expect(frame.left).toBeGreaterThan(0);
    expect(education.right).toBeLessThan(width);
    if (width < 1024) {
      expect(frame.bottom).toBeLessThan(heading.top);
      expect(frame.width / frame.height).toBeCloseTo(342 / 217, 2);
    } else {
      expect(frame.right).toBeLessThan(heading.left);
      expect(frame.height).toBeGreaterThan(frame.width);
    }
    expect(frame.bottom).toBeLessThan(ruler.top);
    await expect(active).toBeInViewport({ ratio: 1 });
    const target = height === 700 ? undefined : primary.get(width);
    if (target) {
      expect(layout.scale).toEqual([1, 1]);
      expect([frame.x, frame.y, frame.width, frame.height].map(Math.round)).toEqual(target.frame);
      expect(layout.lines).toEqual(width === 390 ? [4, 3] : [3, 2]);
      expect(Math.abs(marker.x + marker.width / 2 - target.pin)).toBeLessThan(1);
      await page.screenshot({ path: `artifacts/review/3a/regression/about-${target.name}-${width}x${height}.png` });
    }
    if (width === 320) {
      // About is no longer the last section. Reveal its education rows above the ruler.
      await page.evaluate(() => window.scrollBy(0, document.querySelector("#about")!.getBoundingClientRect().bottom -
        document.querySelector("nav")!.getBoundingClientRect().top));
      await expect.poll(async () => (await page.locator("#about dl").boundingBox())!.y + education.height)
        .toBeLessThan(ruler.top);
      await expect(active).toHaveText("/About");
    } else {
      expect(education.bottom).toBeLessThan(ruler.top);
    }
  });
}

for (const width of primary.keys()) {
  test(`direct About load stays stable during font swap at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : width === 1440 ? 900 : 1440 });
    await page.route("**/*.woff2", async route => {
      await new Promise(resolve => setTimeout(resolve, 250));
      await route.continue();
    });
    await page.goto("/#about");
    await expect(page.locator("nav [aria-current]")).toHaveText("/About");
    const shifts = await page.evaluate(async () => {
      const scores: number[] = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if ("value" in entry) scores.push(Number(entry.value));
      });
      observer.observe({ type: "layout-shift", buffered: true });
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      observer.disconnect();
      return scores;
    });
    expect(shifts).toEqual([]);
  });
}

test("double text leaves the mobile photo label and location legible", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await page.evaluate(() => document.fonts.ready);
  await page.locator("#about").evaluate(section => section.scrollIntoView());
  await expect(page.locator("nav [aria-current]")).toHaveText("/About");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  if (!about.photo.available) {
    const placeholder = (await page.locator("#about [role=img]").boundingBox())!;
    const location = (await page.locator("#about figcaption").boundingBox())!;
    expect(placeholder.y + placeholder.height).toBeLessThan(location.y);
  }
});
