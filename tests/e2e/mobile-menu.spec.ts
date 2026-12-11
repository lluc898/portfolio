import { expect, test } from "@playwright/test";

test("opens and closes the mobile menu after navigation", async ({ page }) => {
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Menú" });
  const mobileMenu = page.locator("[data-mobile-menu]");

  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(mobileMenu).toBeHidden();
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(mobileMenu).toBeVisible();

  await mobileMenu.getByRole("link", { name: "ViajerosHub" }).click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(mobileMenu).toBeHidden();
  await expect(page).toHaveURL(/#proyectos$/);
});

test("Escape closes the mobile menu and restores focus to its button", async ({ page }) => {
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Menú" });
  await menuButton.click();
  await expect(page.locator("[data-mobile-menu]")).toBeVisible();
  await page.keyboard.press("Escape");

  await expect(page.locator("[data-mobile-menu]")).toBeHidden();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(menuButton).toBeFocused();
});

test("keeps the mobile menu CV legible in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    await page.getByRole("button", { name: "Menú" }).click();

    const cv = page.locator("[data-mobile-menu]").getByRole("link", { name: "Descargar CV" });
    await expect(cv).toBeVisible();
    const { color, backgroundColor } = await cv.evaluate((element) => getComputedStyle(element));
    expect(backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(color).not.toBe(backgroundColor);
  }
});
