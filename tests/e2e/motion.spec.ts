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
