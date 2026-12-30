import { expect, test, type Page } from "@playwright/test";
import { site } from "../../src/content/site";
import { home } from "../../src/content/home";

const ruler = (page: Page) => page.getByRole("navigation", { name: site.labels.sections });
const active = (page: Page) => ruler(page).locator('[aria-current="location"]');

// Add only the missing future destinations to the test document.
async function mountSections(page: Page) {
  // Wait for the hydrated ruler to recognize real fragments before adding fixture nodes.
  await page.goto("/#about");
  await expect(active(page)).toHaveText("/About");
  await page.goto("/#home");
  await expect(active(page)).toHaveText("/Home");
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

test("export has six live anchors and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const nav = ruler(page);
  await expect(nav.getByRole("listitem")).toHaveText(site.navigation.map(item => item.label));
  await expect(nav.getByRole("link")).toHaveCount(6);
  await expect(active(page)).toHaveAttribute("href", "/#home");
  await expect(nav.locator('[aria-disabled="true"]')).toHaveCount(0);
  await expect(page.locator("main section[id]")).toHaveCount(6);
  await expect(nav.getByRole("link")).toHaveText(["/Home", "/About", "/Experience", "/Projects", "/Skills", "/Contact"]);
  await expect(nav.getByText("/Contact")).toHaveAttribute("href", "/#contact");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: home.action.label })).toBeFocused();
  await page.keyboard.press("Tab");
  const blog = page.locator("#home").getByRole("link", { name: "Blog" });
  await expect(blog).toBeFocused();
  await expect(blog).toHaveAttribute("href", "/blog/");
  for (const control of await page.locator("#experience a, #experience button, #projects [aria-selected=true], #project-panel button, #project-panel a, #skills button, #contact summary, #contact ul a").all()) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
  }
  await page.keyboard.press("Tab");
  // All section controls precede the ruler in reading order.
  const first = nav.getByText("/Home");
  await expect(first).toBeFocused();
  await expect(first).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#home");
  await expect(active(page)).toHaveText("/Home");
  await nav.getByText("/Contact").click();
  await expect(page).toHaveURL("/#contact");
  await expect(active(page)).toHaveText("/Contact");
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
      await page.goto("/");
      await page.evaluate(() => {
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (...args) {
          if (this.closest("nav")) this.setAttribute("data-animated", "true");
          return animate.apply(this, args);
        };
      });
      await ruler(page).getByText("/About").tap();
      await expect(page).toHaveURL("/#about");
      await expect(active(page)).toHaveText("/About");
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
    await expect(ruler(page).getByRole("link")).toHaveCount(6);
    await ruler(page).getByText("/About").tap();
    await expect(page).toHaveURL("/#about");
    await expect(page.locator("#about h2")).toBeInViewport();
    await ruler(page).getByText("/Experience").tap();
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience h2")).toBeInViewport();
    await ruler(page).getByText("/Home").tap();
    await expect(page).toHaveURL("/#home");
    await expect(page.locator("h1")).toBeInViewport();
  });
});

for (const [width, height] of [
  [320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 720],
  [412, 924], [1366, 768], [1440, 700], [1536, 730], [1440, 900], [1920, 1080], [2560, 1440],
]) {
  test(`ruler fits and clears Home at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const nav = ruler(page);
    // On short screens reveal the end of Home before checking its reserved ruler space.
    await page.locator("#home").evaluate(el => window.scrollTo(0, Math.max(0, el.getBoundingClientRect().height - innerHeight)));
    // The ruler applies its short-screen offset in the next animation frame.
    await expect.poll(() => nav.evaluate(el => el.getBoundingClientRect().bottom)).toBeCloseTo(height, 0);
    const bounds = await nav.evaluate(el => {
      const bottom = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().bottom;
      return {
        width: document.documentElement.scrollWidth,
        trackWidth: el.scrollWidth,
        top: el.getBoundingClientRect().top,
        bottom: el.getBoundingClientRect().bottom,
        viewportHeight: innerHeight,
        contentEnd: Math.max(bottom("figure"), bottom("#home a")),
        rail: el.querySelector("svg")!.getBoundingClientRect().toJSON(),
        targets: Array.from(el.querySelectorAll("li > *"), node => node.getBoundingClientRect().toJSON()),
      };
    });
    expect(bounds.width).toBe(width);
    expect(bounds.trackWidth).toBe(width);
    expect(bounds.top + 0.1).toBeGreaterThanOrEqual(bounds.contentEnd);
    expect(bounds.bottom).toBeCloseTo(bounds.viewportHeight, 0);
    expect(bounds.rail.width).toBeGreaterThan(width * 0.85);
    for (const [index, target] of bounds.targets.entries()) {
      expect(target.width).toBeGreaterThanOrEqual(44);
      expect(target.height).toBeGreaterThanOrEqual(44);
      expect(target.left).toBeGreaterThanOrEqual(bounds.targets[index - 1]?.right ?? 0);
      expect(target.right).toBeLessThanOrEqual(width);
      expect(target.bottom).toBeLessThanOrEqual(bounds.bottom);
    }
    const railY = new Map([[390, 761], [1440, 789], [2560, 1262]]).get(width);
    if (railY && height !== 700) expect(Math.abs(bounds.rail.y - railY)).toBeLessThan(1);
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
  const figure = (await page.locator("#home figure").boundingBox())!;
  expect(figure.y + figure.height).toBeLessThan(inset.y);
  const target = (await active(page).boundingBox())!;
  expect(target.y + target.height).toBeLessThan(844 - 34);
});

test("Home and About anchors, history, direct entry and reload", async ({ page }) => {
  const check = async (id: string) => {
    await expect(page).toHaveURL("/#" + id);
    await expect(active(page)).toHaveAttribute("href", "/#" + id);
    await expect.poll(async () => Math.abs((await page.locator("#" + id).boundingBox())!.y)).toBeLessThan(1);
  };
  await page.goto("/#about");
  await check("about");
  await page.reload();
  await check("about");
  await ruler(page).getByText("/Home").click();
  await check("home");
  await ruler(page).getByText("/About").click();
  await check("about");
  await page.goBack();
  await check("home");
  await page.goForward();
  await check("about");
});

test("scrolling between real sections changes location once each way", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const nav = document.querySelector("nav")!;
    new MutationObserver(() => {
      const current = nav.querySelectorAll("[aria-current]");
      nav.dataset.changes = (nav.dataset.changes ?? "") +
        (current.length === 1 ? current[0].textContent : "invalid");
    }).observe(nav, { subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  });
  const before = await page.evaluate(() => history.length);
  await page.mouse.wheel(0, 1000);
  await expect(active(page)).toHaveText("/About");
  await page.mouse.wheel(0, 600);
  await expect(active(page)).toHaveText("/Experience");
  await page.mouse.wheel(0, -600);
  await expect(active(page)).toHaveText("/About");
  await page.mouse.wheel(0, -1000);
  await expect(active(page)).toHaveText("/Home");
  await expect(ruler(page)).toHaveAttribute("data-changes", "/About/Experience/About/Home");
  await expect(page).toHaveURL("/");
  expect(await page.evaluate(() => history.length)).toBe(before);
});

test("Tab from Home to About and activate with Enter", async ({ page }) => {
  await page.goto("/");
  await ruler(page).getByText("/Home").focus();
  await page.keyboard.press("Tab");
  const aboutLink = ruler(page).getByText("/About");
  await expect(aboutLink).toBeFocused();
  await expect(aboutLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(active(page)).toHaveText("/About");
  await expect(page.locator("#about h2")).toBeInViewport();
});

test("real Experience anchors, direct entry, reload and history", async ({ page }) => {
  const check = async (id: string) => {
    await expect(page).toHaveURL("/#" + id);
    await expect(active(page)).toHaveAttribute("href", "/#" + id);
    await expect.poll(async () => Math.abs((await page.locator("#" + id).boundingBox())!.y)).toBeLessThan(1);
  };
  await page.goto("/#experience");
  await check("experience");
  await page.reload();
  await check("experience");
  for (const id of ["home", "experience", "about", "experience"]) {
    await ruler(page).locator(`a[href="/#${id}"]`).click();
    await check(id);
  }
  await page.goBack();
  await check("about");
  await page.goForward();
  await check("experience");
});

test("Experience is keyboard reachable from About", async ({ page }) => {
  await page.goto("/#about");
  await ruler(page).getByText("/About").focus();
  await page.keyboard.press("Tab");
  await expect(ruler(page).getByText("/Experience")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(active(page)).toHaveText("/Experience");
  await expect(page.locator("#experience h2")).toBeInViewport();
});

test.describe("touch navigation to Experience", () => {
  test.use({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("mobile can open Experience and return Home", async ({ page }) => {
    await page.goto("/");
    await ruler(page).getByText("/Experience").tap();
    await expect(active(page)).toHaveText("/Experience");
    await expect(page.locator("#experience h2")).toBeInViewport();
    await ruler(page).getByText("/Home").tap();
    await expect(active(page)).toHaveText("/Home");
    await expect(page.locator("h1")).toBeInViewport();
  });
});
