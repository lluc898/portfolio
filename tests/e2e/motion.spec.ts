import { expect, test } from "@playwright/test";

test("reduced motion leaves the hero visible and changes theme without a transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: () => { (window as Window & { transitionCalled?: boolean }).transitionCalled = true; },
    });
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Lluc Bosch\s*Ramis/ })).toBeVisible();
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await expect.poll(() => page.locator("[data-reveal]").evaluateAll((items) => items.every((item) => getComputedStyle(item).opacity === "1"))).toBe(true);

  await page.getByRole("button", { name: "Activar modo oscuro" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  expect(await page.evaluate(() => Boolean((window as Window & { transitionCalled?: boolean }).transitionCalled))).toBe(false);
});

test("keeps both languages and all sequences static with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    await expect.poll(() => page.locator("[data-reveal]").evaluateAll((elements) =>
      elements.every((element) => {
        const { opacity, transform } = getComputedStyle(element);
        return opacity === "1" && transform === "none";
      }))).toBe(true);
    await expect(page.locator("[data-sequence]")).toHaveCount(4);
    await expect.poll(() => page.locator('[data-sequence][data-state="done"]').count()).toBe(4);
    await expect(page.locator("[data-sequence-replay]:visible")).toHaveCount(0);

    await page.mouse.wheel(0, 6000);
    await expect.poll(() => page.evaluate(() =>
      document.getAnimations().filter((animation) => animation.playState === "running").length,
    )).toBe(0);
  }
});

test("reveals experience as it enters the viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.locator("#experiencia [data-reveal]").first();
  await expect(heading).toHaveCSS("opacity", "0");
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveCSS("opacity", "1");
});

test("reveals earlier content after jumping to contact", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.keyboard.press("End");

  await expect(page.locator("#projects-title")).toBeVisible();
  const targets = [
    page.locator("#nomads .section-head[data-reveal]"),
    page.locator("#ia .ai-spec dl > div").first(),
    page.locator("#nomads-task > li").first(),
  ];
  for (const target of targets) await expect(target).toHaveCSS("opacity", "1");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps content and all evidence flows visible", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { name: "Teams of AI agents, wrapped in engineering." })).toBeVisible();
    await expect(page.locator("#agent-flow > li")).toHaveCount(7);
    await expect(page.locator("#portfolio-run")).toBeVisible();
    await expect(page.locator("#nomads-arch")).toBeVisible();
    await expect(page.locator("#integration-steps")).toBeVisible();
    await expect(page.locator("[data-sequence-replay]:visible")).toHaveCount(0);
    await expect(page.locator("#ia .section-head")).toHaveCSS("opacity", "1");
  });
});
