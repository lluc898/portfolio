import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// Scroll-driven animations must survive minification: `animation-timeline` cannot travel inside the
// `animation` shorthand, and browsers discard a shorthand that carries view() or scroll().
const SCROLL_ANIMATIONS = [
  { selector: ".hero-field", name: "depth-slow" },
  { selector: ".hero-redesign__portrait", name: "depth-fast" },
  { selector: ".reading-progress span", name: "reading-progress" },
  { selector: ".nomads-stage", name: "stage-open" },
  { selector: ".nomads-browser img", name: "stage-settle" },
  { selector: ".nomads-phone", name: "phone-depth" },
  { selector: ".contact-panel", name: "panel-open" },
] as const;

function builtCss(file: string) {
  const html = readFileSync(new URL(`../../dist/${file}`, import.meta.url), "utf8");
  return [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join("\n");
}

for (const file of ["index.html", "en/index.html"]) {
  test(`build output of ${file} keeps scroll timelines out of the animation shorthand`, () => {
    const css = builtCss(file);
    const declarations = [...css.matchAll(/(?:^|[;{])\s*(animation(?:-[a-z]+)?)\s*:\s*([^;}]*)/g)]
      .map(([, property, value]) => ({ property, value }));

    const shorthandWithTimeline = declarations.filter(({ property, value }) =>
      property === "animation" && /\b(?:view|scroll)\(/.test(value));
    expect(shorthandWithTimeline).toEqual([]);

    const timelines = declarations.filter(({ property }) => property === "animation-timeline");
    expect(timelines.length).toBeGreaterThanOrEqual(SCROLL_ANIMATIONS.length);
    for (const { name } of SCROLL_ANIMATIONS) {
      expect(css).toMatch(new RegExp(`animation-name:\\s*${name}\\b[^}]*animation-timeline:\\s*(?:view|scroll)\\(`));
    }
  });
}

async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  // Scroll timelines resolve on the next frame.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function progress(page: Page, selector: string, name: string) {
  return page.locator(selector).first().evaluate((element, animationName) => {
    const animation = element.getAnimations().find((item) => (item as CSSAnimation).animationName === animationName);
    return animation ? Number(animation.effect?.getComputedTiming().progress ?? 0) : null;
  }, name);
}

async function elementTop(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
}

test.describe("scroll-driven motion", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });

  for (const route of ["/", "/en"]) {
    test(`binds every scroll animation to its timeline on ${route}`, async ({ page }) => {
      await page.goto(route);
      for (const { selector, name } of SCROLL_ANIMATIONS) {
        const style = await page.locator(selector).first().evaluate((element) => {
          const computed = getComputedStyle(element);
          return { name: computed.animationName, timeline: computed.animationTimeline };
        });
        expect(style.name, selector).toBe(name);
        expect(style.timeline, selector).toMatch(/^(?:view|scroll)\(/);
      }
    });
  }

  test("hero depth and reading progress follow the scroll down and back up", async ({ page }) => {
    await page.goto("/");
    const viewport = await page.evaluate(() => window.innerHeight);

    await scrollTo(page, 0);
    expect(await progress(page, ".hero-field", "depth-slow")).toBeCloseTo(0, 2);
    const readingTop = await progress(page, ".reading-progress span", "reading-progress");
    expect(readingTop).toBeCloseTo(0, 2);

    await scrollTo(page, viewport / 2);
    const heroMid = await progress(page, ".hero-field", "depth-slow");
    expect(heroMid).toBeGreaterThan(0.3);
    expect(heroMid).toBeLessThan(0.7);
    const readingMid = await progress(page, ".reading-progress span", "reading-progress");
    expect(readingMid).toBeGreaterThan(0);

    await scrollTo(page, 0);
    expect(await progress(page, ".hero-field", "depth-slow")).toBeCloseTo(0, 2);
    expect(await progress(page, ".reading-progress span", "reading-progress")).toBeLessThan(readingMid!);
  });

  test("ViajerosHub stage and contact panel open on the way down and close on the way back up", async ({ page }) => {
    await page.goto("/");
    const viewport = await page.evaluate(() => window.innerHeight);

    for (const { selector, name } of [
      { selector: ".nomads-stage", name: "stage-open" },
      { selector: ".contact-panel", name: "panel-open" },
    ]) {
      const top = await elementTop(page, selector);
      const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);

      // Below the fold: the reveal has not started.
      await scrollTo(page, Math.max(0, top - viewport * 1.5));
      expect(await progress(page, selector, name), `${selector} before`).toBeCloseTo(0, 2);

      // Partly entered: in progress.
      await scrollTo(page, Math.min(maxScroll, top - viewport * 0.85));
      const partial = await progress(page, selector, name);
      expect(partial, `${selector} partial`).toBeGreaterThan(0);

      // Well inside the viewport: complete (or as far as the page can scroll).
      await scrollTo(page, Math.min(maxScroll, top - viewport * 0.2));
      const opened = await progress(page, selector, name);
      expect(opened, `${selector} opened`).toBeGreaterThan(partial!);

      // Back up: the progress rewinds.
      await scrollTo(page, Math.max(0, top - viewport * 0.85));
      expect(await progress(page, selector, name), `${selector} rewound`).toBeLessThan(opened!);
      await scrollTo(page, Math.max(0, top - viewport * 1.5));
      expect(await progress(page, selector, name), `${selector} reset`).toBeCloseTo(0, 2);
    }
  });

  test("reduced motion attaches no scroll animation", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    for (const { selector } of SCROLL_ANIMATIONS) {
      expect(await page.locator(selector).first().evaluate((element) => getComputedStyle(element).animationName), selector).toBe("none");
    }
    await scrollTo(page, 2000);
    await expect(page.locator(".contact-panel")).toHaveCSS("clip-path", "none");
  });
});
