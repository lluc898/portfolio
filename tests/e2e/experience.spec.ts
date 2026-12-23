import { expect, test } from "@playwright/test";

test("paints the hero name, lead and portrait opaque from the first frame", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const opacities = await page.evaluate(() =>
    [".hero-redesign__title", ".hero-word", ".hero-redesign__lead", ".hero-redesign__portrait img"].flatMap((selector) =>
      [...document.querySelectorAll(selector)].map((element) => getComputedStyle(element).opacity)));
  expect(opacities.length).toBeGreaterThan(4);
  expect(opacities.every((value) => value === "1")).toBe(true);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(/^Lluc Bosch\s+Ramis$/);
});

test("reflows the redesigned hero at 320 px without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    await expect(page.locator(".hero-redesign__title")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});

test.describe("pointer interactions", () => {
  test.skip(({ isMobile }) => isMobile, "Pointer effects only run with a fine pointer.");

  test("lights the signal field, tilts the portrait and pulls magnetic CTAs", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/en");
    const hero = page.locator("#inicio");
    const portrait = page.locator("[data-tilt]");
    const cta = page.locator(".hero-redesign__actions [data-magnetic]").first();

    const box = (await portrait.boundingBox())!;
    await page.mouse.move(box.x - 80, box.y + 40);
    await expect(hero).toHaveAttribute("data-lit", "");
    await expect.poll(() => portrait.evaluate((element) => element.style.getPropertyValue("--tilt-x"))).not.toBe("");

    const ctaBox = (await cta.boundingBox())!;
    await page.mouse.move(ctaBox.x + ctaBox.width - 4, ctaBox.y + 4);
    await expect.poll(() => cta.evaluate((element) => Number.parseFloat(element.style.getPropertyValue("--mag-x")))).toBeGreaterThan(0);

    const card = page.locator("#ia .card").first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await expect(card).toHaveAttribute("data-spot", "");
    await expect(hero).not.toHaveAttribute("data-lit", "");
    await expect.poll(() => cta.evaluate((element) => element.style.getPropertyValue("--mag-x"))).toBe("");
  });

  test("keeps every pointer effect off with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const cta = page.locator(".hero-redesign__actions [data-magnetic]").first();
    await cta.hover();
    await expect(page.locator("#inicio")).not.toHaveAttribute("data-lit", "");
    expect(await cta.evaluate((element) => element.style.getPropertyValue("--mag-x"))).toBe("");
    await expect(page.locator("[data-tilt]")).toHaveCSS("transform", "none");
    expect(await page.evaluate(() =>
      document.getAnimations().filter((animation) => animation.playState === "running").length)).toBe(0);
  });

  test("moves keyboard focus through the hero CTAs without displacing them", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const cta = page.getByRole("link", { name: "Ver cómo trabajo con IA" });
    await cta.focus();
    await expect(cta).toBeFocused();
    await expect(cta).toHaveCSS("outline-style", "solid");
    expect(await cta.evaluate((element) => element.style.getPropertyValue("--mag-x"))).toBe("");
  });
});
