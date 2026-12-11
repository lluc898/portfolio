import { expect, test } from "@playwright/test";

test("offers both language routes from the 404 page", async ({ page, request }) => {
  expect((await request.get("/no-existe")).status()).toBe(404);
  await page.goto("/404");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta ruta no lleva a ninguna parte.");
  await expect(page.locator('main [lang="en"]').getByText("This route doesn't lead anywhere.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Volver al portfolio" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Back to the portfolio" })).toHaveAttribute("href", "/en");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
});
