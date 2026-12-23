import { expect, test, type Page } from "@playwright/test";
import { experienceHeading, experiences } from "../../src/content/experience";
import { hasPublicStudy, visible } from "../../src/content/selectors";
import { site } from "../../src/content/site";

const entries = visible(experiences);
const section = (page: Page) => page.locator("#experience");
const players = (page: Page) => section(page).locator("button");
const clips = (page: Page) => section(page).locator("button video");
const primary = new Map([
  [390, { device: "mobile", x: 24, y: [279, 681], width: 342, marker: 152 }],
  [1440, { device: "laptop", x: 720, y: [191, 474], width: 632, marker: 606 }],
  [2560, { device: "monitor", x: 1274, y: [308, 751], width: 1008, marker: 1077 }],
]);

test("professional details and published study entries come from the content module", async ({ page }) => {
  await page.goto("/#experience");
  const region = page.getByRole("region", { name: experienceHeading + "." });
  await expect(region.getByRole("heading", { level: 2 })).toHaveText(experienceHeading + ".");
  expect(entries.map(entry => entry.slug)).toEqual(["cognizant", "wild-by-nature"]);
  const rows = region.getByRole("article");
  await expect(rows).toHaveCount(entries.length);
  for (const [index, entry] of entries.entries()) {
    const row = rows.nth(index);
    await expect(row.getByRole("heading", { level: 3 })).toHaveText(entry.title);
    await expect(row.getByTitle(entry.period!)).toBeVisible();
    await expect(row.getByText(entry.role, { exact: true })).toBeVisible();
    await expect(row.getByText(entry.summary, { exact: true })).toBeVisible();
    const arrow = row.getByRole("link");
    if (hasPublicStudy(entry)) {
      await expect(arrow).toHaveAccessibleName(`${site.labels.caseStudy} — ${entry.title}`);
      await expect(arrow).toHaveAttribute("href", `/experience/${entry.slug}/`);
    } else {
      await expect(arrow).toHaveCount(0);
      await expect(row.locator("a")).toHaveCount(0);
    }
    await expect(players(page).nth(index)).toHaveAccessibleDescription(entry.preview!.description);
    expect((await page.request.get(`/experience/${entry.slug}/`)).status()).toBe(hasPublicStudy(entry) ? 200 : 404);
  }
});

test("offscreen media stays idle, both previews play and user pause persists", async ({ page, browserName }) => {
  const requests: string[] = [];
  page.on("request", request => {
    if (/\.mp4$|\.webp$/.test(request.url())) requests.push(new URL(request.url()).pathname);
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const first = clips(page).first();
  const second = clips(page).last();
  await expect(first).toHaveJSProperty("readyState", 0);
  expect(requests).toEqual([]);
  const nav = page.getByRole("navigation");
  await nav.getByText("/Experience").click();
  await expect.poll(() => first.evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0.2);
  await expect.poll(() => second.evaluate(v => (v as HTMLVideoElement).currentTime)).toBeGreaterThan(0.2);
  const times = () => clips(page).evaluateAll(nodes => nodes.map(v => (v as HTMLVideoElement).currentTime));
  const start = await times();
  await expect.poll(async () => (await times()).every((t, i) => t > start[i] + 0.3)).toBe(true);
  await nav.getByText("/About").click();
  for (const clip of [first, second]) await expect(clip).toHaveJSProperty("paused", true);
  await nav.getByText("/Experience").click();
  for (const clip of [first, second]) await expect(clip).toHaveJSProperty("paused", false);
  await expect(players(page).last()).toHaveAccessibleName(/Pause/);
  for (const [i, entry] of entries.entries()) {
    const clip = clips(page).nth(i);
    await expect(clip).toHaveAttribute("src", entry.preview!.src);
    await expect(clip).toHaveJSProperty("duration", i ? 9 : 21);
    await expect(clip).toHaveJSProperty("muted", true);
    await expect(clip).toHaveJSProperty("loop", true);
    await expect(clip).toHaveAttribute("playsinline", "");
    if (await clip.evaluate(video => "playsInline" in video)) {
      await expect(clip).toHaveJSProperty("playsInline", true);
    }
    if (browserName === "webkit") {
      // The Windows WebKit media backend reports the displayed frame dimensions.
      const frame = await clip.evaluate(node => {
        const video = node as HTMLVideoElement;
        return { width: video.videoWidth, height: video.videoHeight, displayed: video.getBoundingClientRect().toJSON() };
      });
      expect(frame.width / frame.height).toBeCloseTo(25 / 9, 1);
      expect(frame.displayed.width / frame.displayed.height).toBeCloseTo(25 / 9, 1);
    } else {
      await expect(clip).toHaveJSProperty("videoWidth", i ? 1200 : 1800);
      await expect(clip).toHaveJSProperty("videoHeight", i ? 432 : 648);
    }
    expect(requests).not.toContain(entry.study!.media!.src);
  }
  await players(page).last().focus();
  await page.keyboard.press("Space");
  await expect(second).toHaveJSProperty("paused", true);
  await nav.getByText("/Home").click();
  await nav.getByText("/Experience").click();
  await expect(players(page).last()).toHaveAccessibleName(/Play/);
  await expect(second).toHaveJSProperty("paused", true);
});

test("both previews loop and respect document visibility and independent pause", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/#experience");
  const first = clips(page).first();
  const second = clips(page).last();
  for (const control of await players(page).all()) await expect(control).toHaveAccessibleName(/Pause/);
  expect((await second.boundingBox())!.y).toBeGreaterThan((await page.locator("nav").boundingBox())!.y);
  await clips(page).evaluateAll(nodes => nodes.forEach(node => {
    const video = node as HTMLVideoElement;
    video.currentTime = video.duration - 0.35;
  }));
  await expect.poll(() => clips(page).evaluateAll(nodes => nodes.every(node => {
    const video = node as HTMLVideoElement;
    return video.currentTime > 0 && video.currentTime < 3 && !video.paused;
  }))).toBe(true);
  const setHidden = (hidden: boolean) => page.evaluate(value => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
  await setHidden(true);
  for (const clip of [first, second]) await expect(clip).toHaveJSProperty("paused", true);
  await setHidden(false);
  for (const clip of [first, second]) await expect(clip).toHaveJSProperty("paused", false);
  await players(page).first().click();
  await expect(first).toHaveJSProperty("paused", true);
  await setHidden(true);
  await expect(second).toHaveJSProperty("paused", true);
  await setHidden(false);
  await expect(second).toHaveJSProperty("paused", false);
  await expect(first).toHaveJSProperty("paused", true);
  await players(page).first().press("Enter");
  await expect(first).toHaveJSProperty("paused", false);
});

test("blocked autoplay offers independent explicit retries", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLMediaElement.prototype.play;
    const attempted = new WeakSet<HTMLMediaElement>();
    HTMLMediaElement.prototype.play = function () {
      if (attempted.has(this)) return original.call(this);
      attempted.add(this);
      return Promise.reject(new DOMException("Autoplay denied", "NotAllowedError"));
    };
  });
  await page.goto("/#experience");
  for (const control of await players(page).all()) {
    await expect(control).toHaveAttribute("data-prompt", "true");
    await expect(control).toHaveAccessibleName(/Play/);
    await expect(control.locator("span")).toHaveCSS("opacity", "1");
    await control.press("Enter");
    await expect(control).toHaveAccessibleName(/Pause/);
  }
});

test("a failed overview retains its frame and the other preview works", async ({ page }) => {
  await page.route("**/Experience-Cognizant-Motion.mp4", route => route.abort());
  await page.goto("/#experience");
  const control = players(page).first();
  await expect(control).toBeDisabled();
  await expect(control).toContainText(site.labels.fallback);
  const box = (await control.boundingBox())!;
  expect(box.width / box.height).toBeCloseTo(25 / 9, 2);
  await expect(clips(page).last()).toHaveJSProperty("paused", false);
});

test.describe("reduced motion on a phone", () => {
  test.use({ isMobile: true, hasTouch: true, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  test("posters precede explicit play and touch pauses", async ({ page }) => {
    await page.goto("/#experience");
    for (const [index, entry] of entries.entries()) {
      const video = clips(page).nth(index);
      await expect(video).toHaveAttribute("poster", entry.preview!.src.replace(".mp4", ".webp"));
      await expect(video).not.toHaveAttribute("src");
      await expect(video).toHaveJSProperty("paused", true);
      await players(page).nth(index).tap();
      await expect(video).toHaveJSProperty("paused", false);
      await expect(players(page).nth(index)).toHaveAccessibleName(/Pause/);
      await players(page).nth(index).tap();
      await expect(video).toHaveJSProperty("paused", true);
    }
  });
});

test.describe("static export", () => {
  test.use({ javaScriptEnabled: false });
  test("both entries and poster fallbacks work without JavaScript", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation").getByText("/Experience").click();
    await expect(section(page).locator("h2")).toBeInViewport();
    await expect(section(page).locator("h3")).toHaveText(entries.map(entry => entry.title));
    const posters = section(page).locator("noscript video");
    await expect(posters).toHaveCount(2);
    for (const poster of await posters.all()) {
      await expect(poster).toBeVisible();
      expect((await page.request.get((await poster.getAttribute("poster"))!)).status()).toBe(200);
    }
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 720],
  [412, 924], [1366, 768], [1440, 700], [1536, 730], [1440, 900], [1920, 1080], [2560, 1440],
]) {
  test(`Experience layout at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/#experience");
    await expect(page.locator("nav [aria-current]")).toHaveText("/Experience");
    await page.evaluate(() => document.fonts.ready);
    const target = height === 700 ? undefined : primary.get(width);
    if (target) {
      await expect(page.locator("#splash")).toBeHidden();
      // Freeze both decoded frames without changing either user's playback intent.
      for (const control of await players(page).all()) await expect(control).toHaveAccessibleName(/Pause/);
      await page.mouse.move(0, 0);
      await clips(page).evaluateAll(async nodes => {
        await Promise.all(nodes.map((node, i) => new Promise<void>((resolve, reject) => {
          const video = node as HTMLVideoElement;
          video.pause();
          video.addEventListener("seeked", () => resolve(), { once: true });
          video.addEventListener("error", () => reject(video.error), { once: true });
          video.currentTime = i ? 0.4 : 11.45;
        })));
        await Promise.all(document.getAnimations().map(a => a.finished));
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
    }
    const layout = await section(page).evaluate(root => ({
      scrollWidth: document.documentElement.scrollWidth,
      scale: [devicePixelRatio, visualViewport?.scale],
      top: root.getBoundingClientRect().top,
      nav: document.querySelector("nav")!.getBoundingClientRect().top,
      pin: document.querySelector("nav [aria-current] span")!.getBoundingClientRect().toJSON(),
      rows: Array.from(root.querySelectorAll("article"), row => ({
        box: row.getBoundingClientRect().toJSON(),
        media: row.querySelector("button")!.getBoundingClientRect().toJSON(),
        copy: row.firstElementChild!.getBoundingClientRect().toJSON(),
      })),
    }));
    expect(layout.scrollWidth).toBe(width);
    expect(Math.abs(layout.top)).toBeLessThan(1);
    for (const [index, { media, copy, box }] of layout.rows.entries()) {
      expect(media.width / media.height).toBeCloseTo(25 / 9, 2);
      expect(media.right).toBeLessThan(width);
      expect(copy.left).toBeGreaterThan(0);
      expect(media.bottom).toBeLessThanOrEqual(box.bottom + 0.1);
      if (width < 1024) expect(media.top).toBeGreaterThan(copy.bottom);
      else expect(media.left).toBeGreaterThan(copy.right);
      if (width >= 1024 || width === 412 || !index) expect(Math.max(media.bottom, copy.bottom)).toBeLessThan(layout.nav);
      if (target) {
        expect(Math.abs(media.x - target.x)).toBeLessThan(1);
        expect(Math.abs(media.width - target.width)).toBeLessThan(1);
        expect(Math.abs(media.y - target.y[index])).toBeLessThan(3);
      }
    }
    if (target) {
      expect(layout.scale).toEqual([1, 1]);
      expect(Math.abs(layout.pin.x + layout.pin.width / 2 - target.marker)).toBeLessThan(1);
      await page.screenshot({ path: `artifacts/review/3a/regression/experience-${target.device}-${width}x${height}.png` });
    }
    for (const [index, button] of (await players(page).all()).entries()) {
      if (hasPublicStudy(entries[index])) {
        await page.keyboard.press("Tab");
        const link = section(page).getByRole("article").nth(index).getByRole("link");
        await expect(link).toBeFocused();
        await expect(link).toHaveCSS("outline-style", "solid");
      }
      await page.keyboard.press("Tab");
      await expect(button).toBeFocused();
      await expect(button).toHaveCSS("outline-style", "solid");
      await expect.poll(() => button.evaluate(node => node.getBoundingClientRect().bottom))
        .toBeLessThanOrEqual(layout.nav - 6);
    }
    if (width < 1024) {
      expect(layout.rows[1].copy.top - layout.rows[0].media.bottom).toBeGreaterThanOrEqual(48);
      // The end of Experience now precedes Projects. Reveal its own bottom edge.
      await section(page).evaluate(el => scrollBy(0, el.getBoundingClientRect().bottom -
        document.querySelector("nav")!.getBoundingClientRect().top));
      await expect(players(page).last()).toBeInViewport({ ratio: 1 });
      await expect.poll(async () => (await players(page).last().boundingBox())!.y + layout.rows[1].media.height)
        .toBeLessThan(layout.nav);
      await expect(page.locator("nav [aria-current]")).toHaveText("/Experience");
    }
  });
}

for (const [width, height] of [[390, 844], [1440, 900], [2560, 1440]]) {
  test(`stable Experience fonts and preview frames at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.route(/\.(woff2|mp4|webp)$/, async route => {
      await new Promise(resolve => setTimeout(resolve, 250));
      await route.continue();
    });
    await page.goto("/#experience");
    await expect(players(page).first()).toHaveAccessibleName(/Pause/);
    const shifts = await page.evaluate(async () => {
      await document.fonts.ready;
      const scores: number[] = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if ("value" in entry) scores.push(Number(entry.value));
      });
      observer.observe({ type: "layout-shift", buffered: true });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      observer.disconnect();
      return scores;
    });
    expect(shifts).toEqual([]);
  });
}
