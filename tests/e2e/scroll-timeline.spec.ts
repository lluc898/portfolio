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

// Ranges as they must reach the browser after minification. phone-depth spans the whole crossing:
// `entry 0% exit 100%` was compiled to `entry exit 0%`, which ended the motion as the phone began to leave.
const COMPILED_RANGES = {
  "stage-open": "entry cover 40%",
  "stage-settle": "entry cover 50%",
  "phone-depth": "cover",
  "panel-open": "entry cover 35%",
} as const;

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

    for (const [name, range] of Object.entries(COMPILED_RANGES)) {
      const rule = css.match(new RegExp(`\\{[^{}]*animation-name:\\s*${name}\\b[^{}]*\\}`))?.[0] ?? "";
      expect(rule.match(/animation-range:\s*([^;}]+)/)?.[1]?.trim(), name).toBe(range);
    }
    expect(css).not.toMatch(/animation-range(?:-end)?:[^;}]*exit 0%/);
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

// Scrolls so the element's top edge sits at `fraction` of the viewport height (1 = bottom edge,
// 0 = top edge, negative = above it). Measured on every step, since lazy images above can still shift
// layout, and from offsets, since the animated transform/translate would move the bounding rect.
async function placeTop(page: Page, selector: string, fraction: number) {
  await page.locator(selector).first().evaluate((element, at) => {
    let top = 0;
    for (let node = element as HTMLElement | null; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
    window.scrollTo({ top: top - window.innerHeight * at, behavior: "instant" });
  }, fraction);
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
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

    for (const { selector, name } of [
      { selector: ".nomads-stage", name: "stage-open" },
      { selector: ".contact-panel", name: "panel-open" },
    ]) {
      // Below the fold: the reveal has not started.
      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), `${selector} before`).toBeCloseTo(0, 2);

      // Partly entered: in progress.
      await placeTop(page, selector, 0.85);
      const partial = await progress(page, selector, name);
      expect(partial, `${selector} partial`).toBeGreaterThan(0);

      // Well inside the viewport: complete (or as far as the page can scroll).
      await placeTop(page, selector, 0.2);
      const opened = await progress(page, selector, name);
      expect(opened, `${selector} opened`).toBeGreaterThan(partial!);

      // Back up: the progress rewinds.
      await placeTop(page, selector, 0.85);
      expect(await progress(page, selector, name), `${selector} rewound`).toBeLessThan(opened!);
      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), `${selector} reset`).toBeCloseTo(0, 2);
    }
  });

  for (const route of ["/", "/en"]) {
    test(`ViajerosHub screenshot settles against the page scroll, down and back up, on ${route}`, async ({ page }) => {
      await page.goto(route);
      const selector = ".nomads-browser img";
      const name = "stage-settle";

      // The frame clips without becoming a scroll container, so view() tracks the page, not the frame.
      await expect(page.locator(".nomads-browser")).toHaveCSS("overflow", "clip");

      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), "before").toBeCloseTo(0, 2);

      await placeTop(page, selector, 0.85);
      const entering = (await progress(page, selector, name))!;
      expect(entering, "entering").toBeGreaterThan(0.05);
      expect(entering, "entering").toBeLessThan(0.5);

      await placeTop(page, selector, 0.5);
      const settling = (await progress(page, selector, name))!;
      expect(settling, "settling").toBeGreaterThan(entering);
      expect(settling, "settling").toBeLessThan(0.95);

      await placeTop(page, selector, 0);
      expect(await progress(page, selector, name), "settled").toBeCloseTo(1, 2);

      await placeTop(page, selector, 0.85);
      expect(await progress(page, selector, name), "rewound").toBeCloseTo(entering, 2);
      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), "reset").toBeCloseTo(0, 2);
    });

    test(`ViajerosHub phone drifts across the whole crossing, including its exit, on ${route}`, async ({ page }) => {
      await page.goto(route);
      const selector = ".nomads-phone";
      const name = "phone-depth";

      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), "before").toBeCloseTo(0, 2);

      await placeTop(page, selector, 0.5);
      const crossing = (await progress(page, selector, name))!;
      expect(crossing, "crossing").toBeGreaterThan(0.1);
      expect(crossing, "crossing").toBeLessThan(0.7);

      // Top edge at the top of the viewport: the phone is leaving and must still be moving.
      // With the `entry exit 0%` range it was already finished here.
      await placeTop(page, selector, 0);
      const leaving = (await progress(page, selector, name))!;
      expect(leaving, "leaving").toBeGreaterThan(crossing);
      expect(leaving, "leaving").toBeLessThan(0.95);

      await placeTop(page, selector, -1.5);
      expect(await progress(page, selector, name), "gone").toBeCloseTo(1, 2);

      await placeTop(page, selector, 0);
      expect(await progress(page, selector, name), "rewound").toBeCloseTo(leaving, 2);
      await placeTop(page, selector, 1.5);
      expect(await progress(page, selector, name), "reset").toBeCloseTo(0, 2);
    });
  }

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
