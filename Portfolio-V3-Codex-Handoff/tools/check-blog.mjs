/* global document, innerWidth, scrollY, window */
import { chromium, firefox, webkit, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import http from "node:http";
import sirv from "sirv";
import { articlePath, firstImage } from "../src/content/blog/types.ts";
import { origin } from "../src/content/seo.ts";

const dir = "artifacts/review/notes";
const gallery = process.argv.includes("--gallery");
const root = readFileSync(join(dir, gallery ? "gallery-root.txt" : "root.txt"), "utf8");
const engine = process.argv.find((arg) => ["firefox", "webkit"].includes(arg)) ?? "chromium";
const { posts, review } = JSON.parse(readFileSync(join(root, ".blog-cache/articles.json"), "utf8"));
assert(review);
const out = join(root, "out");
const server = http.createServer(sirv(out));
const browser = await { chromium, firefox, webkit }[engine].launch();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port;
const first = articlePath(posts[0].slug);
const matrix = [
  [320, 568],
  [320, 640],
  [360, 800],
  [412, 915],
  [360, 740],
  [390, 844],
  [430, 932],
  [667, 375],
  [699, 820],
  [700, 820],
  [768, 1024],
  [844, 390],
  [1023, 768],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 700],
  [1440, 900],
  [1536, 730],
  [1920, 900],
  [1920, 1080],
  [2560, 1300],
  [2560, 1440],
  [3440, 1440],
];
const rows = [];
const errors = [];

async function checkPhoneFontSwap(path) {
  const phone = await browser.newPage({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75 });
  const gate = Promise.withResolvers();
  await phone.route("**/*.woff2", async (route) => {
    await gate.promise;
    await route.continue();
  });
  const geometry = () => phone.evaluate(() => {
    const title = document.querySelector("article h1");
    return {
      height: title.getBoundingClientRect().height,
      firstSection: document.querySelector("article section").getBoundingClientRect().top,
      loaded: document.fonts.check('710 32px "Inter Variable"', title.textContent),
    };
  });
  try {
    await phone.goto(base + path, { waitUntil: "domcontentloaded" });
    await phone.waitForFunction(() => document.fonts.status === "loading");
    const fallback = await geometry();
    assert.equal(fallback.loaded, false);
    gate.resolve();
    await phone.evaluate(() => document.fonts.ready);
    const loaded = await geometry();
    assert.equal(loaded.loaded, true);
    assert.equal(loaded.height, fallback.height, "Title rewrapped at 412px on " + path);
    assert.equal(loaded.firstSection, fallback.firstSection, "Article shifted on " + path);
  } finally {
    gate.resolve();
    await phone.close();
  }
}

try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  p.on("pageerror", (e) => errors.push(e.message));
  const files = [];
  p.on("request", (r) => files.push(r.url()));
  const button = (name) => p.getByRole("button", { name, exact: true });
  const enter = async (name) => button(name).press("Enter");
  const cards = p.locator("main h2 a");
  async function go(path) {
    const response = await p.goto(base + path);
    assert.equal(response.status(), 200);
    await p.evaluate(() => document.fonts.ready);
  }
  if (!gallery) {
    if (engine === "chromium") {
      for (const post of posts.slice(0, 2)) await checkPhoneFontSwap(articlePath(post.slug));
      console.log("412px fallback and loaded article positions matched");
    }
    for (const path of ["/blog/", first]) {
      await go(path);
      for (const [width, height] of matrix) {
        await p.setViewportSize({ width, height });
        await p.evaluate(() => window.scrollTo(0, 0));
        const data = await p.evaluate(() => {
          const cards = [...document.querySelectorAll("main li h2")];
          const rect = (n) => n.getBoundingClientRect();
          const imgs = [...document.querySelectorAll("main img")].map((n) => rect(n));
          const top = imgs[0].top;
          const boxes = cards.map((h) => rect(h.closest("li")));
          const columns = innerWidth < 1024 ? 2 : 3;
          const inside = cards.every((h, i) => {
            const box = boxes[i];
            const firstInRow = i - (i % columns);
            const body = h.nextElementSibling;
            const lines = (el) => rect(el).height / parseFloat(window.getComputedStyle(el).lineHeight);
            return (
              lines(h) <= 3.05 &&
              lines(body) <= 3.05 &&
              Math.abs(imgs[i].top - imgs[firstInRow].top) < 1 &&
              Math.abs(box.bottom - boxes[firstInRow].bottom) < 1 &&
              rect(h).bottom <= imgs[i].top + 1 &&
              rect(body).bottom <= imgs[i].top + 1 &&
              window.getComputedStyle(h.closest("li").querySelector("img")).objectFit === "contain" &&
              [...h.closest("li").children].every((child) => {
                const r = rect(child);
                return !r.height || (r.top >= box.top - 1 && r.bottom <= box.bottom + 1 &&
                  r.left >= box.left - 1 && r.right <= box.right + 1);
              })
            );
          });
          const numbers = [...document.querySelectorAll("article nav a span, article section h2 span")]
            .filter((el) => el.offsetHeight);
          const section = document.querySelector("article section");
          const compact = cards.every((h, i) => {
            const card = h.closest("li");
            const body = card.querySelector("p");
            const line = parseFloat(window.getComputedStyle(h).lineHeight);
            const link = h.querySelector("a");
            const thumb = imgs[i];
            const hit = document.elementFromPoint(thumb.left + 5, thumb.top + 5);
            return (
              (innerWidth < 700
                ? !body.offsetHeight && rect(h).height <= 3 * line + 1
                : body.offsetHeight > 0) &&
              (thumb.top + 5 >= window.innerHeight || thumb.top + 5 < 0 || hit?.closest("a") === link)
            );
          });
          return {
            compact,
            inside,
            initial: scrollY,
            heading: parseFloat(window.getComputedStyle(document.querySelector("h1")).fontSize),
            rowEnds: boxes.filter((_, i) => i % columns === 0).map((box) => box.bottom),
            firstSectionEnd: section && rect(section).bottom,
            numbersIntact: numbers.every(
              (n) => rect(n).height <= parseFloat(window.getComputedStyle(n).lineHeight) + 1,
            ),
            overflow: document.documentElement.scrollWidth - innerWidth,
            columns: cards.length ? imgs.filter((r) => Math.abs(r.top - top) < 1).length : 0,
            outside: [...document.querySelectorAll("main :is(h1,h2,p,pre,a,button,img)")]
              .filter((n) => rect(n).right > innerWidth + 1 || rect(n).left < -1)
              .map((n) => n.outerHTML.slice(0, 65)),
          };
        });
        assert.equal(data.overflow, 0, path + " " + width);
        const size = path + " " + width + "x" + height;
        assert.equal(data.initial, 0, size);
        assert(data.numbersIntact && data.inside, "Numbers and card geometry " + size);
        if (width >= 1024) {
          assert(data.heading <= (width <= 1536 ? 42 : 48), "Bounded heading " + size);
          if (path === first) {
            assert(data.firstSectionEnd <= height - 16, "First section " + size);
          } else {
            const requiredRows = height >= 1300 ? 2 : 1;
            assert.equal(data.rowEnds.length, 2, size);
            assert(data.rowEnds[requiredRows - 1] <= height - 16, "Complete rows " + size);
          }
        }
        assert(data.compact, "Card content and click area " + width);
        assert.deepEqual(data.outside, [], path + " " + width + " " + data.outside.join(","));
        assert.equal(data.columns, path === first ? 0 : width < 1024 ? 2 : 3, "grid " + width);
        rows.push({ path, width, height, ...data });
      }
    }
    writeFileSync(join(dir, engine + ".json"), JSON.stringify(rows, null, 2));
    console.log(engine, browser.version(), rows.length, "responsive checks");
    await p.setViewportSize({ width: 1366, height: 768 });
    await go("/blog/");
    await expect(cards).toHaveCount(6);
    await expect(p.locator('body>nav, #section-links, body>a[href="/blog/"]')).toHaveCount(0);
    await p.getByRole("link", { name: "Back to Portfolio" }).press("Enter");
    await expect(p).toHaveURL(base + "/");
    await expect(p.locator("body>nav a")).toHaveCount(6);
    await p.locator('body>a[href="/blog/"]').press("Enter");
    await expect(p).toHaveURL(base + "/blog/");
    await expect(p.locator("#splash")).toBeHidden();
    await expect(button("FastAPI")).toBeEnabled();
    await enter("FastAPI");
    await expect(cards).toHaveCount(2);
    await expect(button("FastAPI")).toHaveAttribute("aria-pressed", "true");
    // A filtered row fits a laptop. Use a short viewport to exercise real scroll restoration.
    await p.setViewportSize({ width: 1366, height: 360 });
    await p.evaluate(() => window.scrollTo(0, 140));
    const offset = await p.evaluate(() => scrollY);
    assert(offset > 0);
    await cards.first().press("Enter");
    await p.waitForURL(base + first);
    await p.goBack();
    await expect(cards).toHaveCount(2);
    await expect.poll(() => p.evaluate(() => scrollY)).toBeCloseTo(offset, 0);
    await p.setViewportSize({ width: 1366, height: 768 });
    await enter("All");
    await expect(cards).toHaveCount(6);
    await go("/blog/?topic=missing");
    await enter("Clear filters");
    await expect(cards).toHaveCount(6);
    await go(first);
    await p.reload();
    await expect(p.getByRole("group", { name: "PDF pages" })).toHaveCount(0);
    await p.locator('nav:visible a[href="#delete"]:visible').press("Enter");
    await expect(p).toHaveURL(base + first + "#delete");
    await expect(p.locator("#delete")).toBeInViewport();
    await expect(p.locator('nav > div a[href="#delete"]')).toHaveAttribute("aria-current", "location");
    await p.setViewportSize({ width: 2560, height: 1440 });
    for (const id of ["retry", "delete", "result", "media"]) {
      const entry = p.locator('nav > div a[href="#' + id + '"]');
      await entry.press("Enter");
      await expect(p).toHaveURL(base + first + "#" + id);
      await expect(p.locator("#" + id)).toBeInViewport();
      await expect(entry).toHaveAttribute("aria-current", "location");
    }
    await p.setViewportSize({ width: 1366, height: 768 });
    // Force an unusually long label without changing any editorial source.
    const link = p.locator('nav > div a[href="#delete"]');
    await link.evaluate((node) => {
      node.lastChild.textContent = "A very long section heading ".repeat(4);
    });
    const number = link.locator("span");
    assert(await number.evaluate((n) => {
      const line = parseFloat(window.getComputedStyle(n).lineHeight);
      return n.parentElement.offsetHeight > 3 * line && n.offsetHeight <= line + 1;
    }), "Only the label may wrap");
    await p.evaluate(() =>
      Object.defineProperty(window.navigator, "clipboard", { value: undefined, configurable: true }),
    );
    await enter("Copy link");
    await expect(p.getByRole("textbox")).toHaveValue(origin + first);
    await p.evaluate(() =>
      Object.defineProperty(window.navigator, "clipboard", {
        value: {
          writeText: async (s) => {
            window.copied = s;
          },
        },
      }),
    );
    await enter("Copy link");
    await expect(p.getByText("Link copied")).toBeVisible();
    assert.equal(await p.evaluate(() => window.copied), origin + first);
    await enter("Expand");
    await expect(p.getByRole("dialog")).toBeVisible();
    await expect(button("Close ×")).toBeFocused();
    await p.keyboard.press("Escape");
    await expect(button("Expand")).toBeFocused();
    await p.getByRole("link", { name: /Back to Blog/ }).press("Enter");
    await expect(p).toHaveURL(base + "/blog/");
    await go("/blog/a-stale-read/");
    assert(!files.some((s) => s.endsWith(".pdf")));
    const documentMedia = posts.find((post) => post.slug === "a-stale-read").media;
    const previews = [documentMedia.preview, ...documentMedia.remainingPages];
    assert.equal(previews.length, 4);
    const pager = p.getByRole("group", { name: "PDF pages" });
    const previous = button("Previous PDF page");
    const next = button("Next PDF page");
    const preview = p.locator("#media img").first();
    await expect(previous).toBeDisabled();
    await expect(preview).toHaveAttribute("src", previews[0].src);
    assert(!files.some((url) => /a-stale-read\/[234]-/.test(url)));
    await next.click();
    await expect(preview).toHaveAttribute("src", previews[1].src);
    await enter("Expand");
    const expanded = p.locator("dialog img");
    await expect(expanded).toHaveAttribute("src", previews[1].original);
    await p.keyboard.press("ArrowRight");
    await expect(expanded).toHaveAttribute("src", previews[2].original);
    await p.locator("dialog").getByRole("button", { name: "Next PDF page" }).click();
    await expect(expanded).toHaveAttribute("src", previews[3].original);
    await expect(p.locator("dialog").getByRole("button", { name: "Next PDF page" })).toBeDisabled();
    await p.keyboard.press("ArrowRight");
    await expect(expanded).toHaveAttribute("src", previews[3].original);
    await p.keyboard.press("Escape");
    await expect(button("Expand")).toBeFocused();
    await expect(pager.getByRole("status")).toHaveText("Page 4 / 4");
    await expect(next).toBeDisabled();
    await previous.click();
    await previous.press("ArrowLeft");
    await expect(preview).toHaveAttribute("src", previews[1].src);
    await previous.press("Enter");
    await expect(previous).toBeDisabled();
    await expect(preview).toHaveAttribute("src", previews[0].src);
    assert(!files.some((s) => s.endsWith(".pdf")));
    const pdf = p.getByText("Open PDF", { exact: true });
    assert.equal(await pdf.getAttribute("href"), await p.getByText("Download PDF").getAttribute("href"));
    assert.equal((await p.request.get(base + (await pdf.getAttribute("href")))).status(), 200);
    await expect(p.getByText("Next article")).toHaveCount(0);
    await p.screenshot({ path: dir + "/pdf-" + engine + ".png", fullPage: true });
    const touch = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await touch.goto(base + "/blog/");
    const thumb = await touch.locator("main li img").first().boundingBox();
    await touch.touchscreen.tap(thumb.x + 22, thumb.y + 22);
    await expect(touch).toHaveURL(base + first);
    await touch.locator("summary").tap();
    await touch.locator('details a[href="#result"]').tap();
    await expect(touch.locator("#result")).toBeInViewport();
    await touch.close();
    const missing = await browser.newPage();
    let blocked = 0;
    await missing.route("**/blog-media/**", (route) => {
      blocked++;
      return route.abort();
    });
    await missing.goto(base + first);
    await missing.locator("#media").scrollIntoViewIfNeeded();
    await expect(missing.getByText(posts[0].media.alt, { exact: true })).toBeVisible();
    assert(blocked > 0);
    await expect(missing.locator("pre")).toContainText("owner_id = $1");
    await missing.close();
  } else {
    await go("/blog/");
    await expect(cards).toHaveCount(7);
    await go("/blog/login-response-times/");
    await expect(p.getByRole("group", { name: "PDF pages" })).toHaveCount(0);
    const slides = posts.at(-1).media.images;
    await expect(button("Previous")).toBeDisabled();
    assert(!files.some((u) => /login-response-times\/[23]-/.test(u)));
    for (let i = 0; i < slides.length; i++) {
      if (i) await enter("Next");
      await expect(p.locator("#media img")).toHaveAttribute("alt", slides[i].alt);
      await expect(p.getByRole("status").filter({ hasText: "/ 3" })).toHaveText(i + 1 + " / 3");
    }
    await expect(button("Next")).toBeDisabled();
    await enter("Previous");
    await expect(p.locator("#media img")).toHaveAttribute("alt", slides[1].alt);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.locator("#media img").evaluate((image) => image.decode());
    await p.screenshot({ path: dir + "/gallery-" + engine + ".png", fullPage: true });
  }
  const plain = await browser.newPage({ javaScriptEnabled: false });
  for (const post of [null, ...posts]) {
    const path = post ? articlePath(post.slug) : "/blog/";
    assert.equal((await plain.goto(base + path)).status(), 200);
    assert.equal((await plain.reload()).status(), 200);
    await expect(plain.locator("h1")).toHaveCount(1);
    await expect(plain.locator('body>nav, #section-links, body>a[href="/blog/"]')).toHaveCount(0);
    await expect(
      plain.getByRole("link", { name: post ? "Back to Blog" : "Back to Portfolio" }),
    ).toHaveAttribute("href", post ? "/blog/" : "/");
    await expect(plain.locator("link[rel=canonical]")).toHaveAttribute("href", origin + path);
    await expect(plain.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + path);
    await expect(plain.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    if (!post) {
      await expect(plain.locator("main h2 a")).toHaveCount(posts.length);
      continue;
    }
    const graph = JSON.parse(await plain.locator('script[type="application/ld+json"]').textContent())[
      "@graph"
    ];
    assert.equal(graph.at(-1).headline, post.title);
    assert.equal(graph.at(-1).datePublished, undefined);
    const img = firstImage(post.media);
    for (const variant of [img.src, ...img.srcSet.split(", ")]) {
      const file = variant.split(" ")[0];
      assert(statSync(join(out, file)).size <= 180000, file);
    }
    if (post.media.type === "gallery") await expect(plain.locator("#media img")).toHaveCount(3);
  }
  assert.equal((await plain.goto(base + "/blog/missing-article/")).status(), 404);
  assert.deepEqual(errors, []);
  console.log(
    engine,
    posts.length,
    "direct articles, refresh, metadata, 404, no script, controls and media passed",
  );
} finally {
  await browser.close();
  server.close();
}
