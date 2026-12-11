import { expect, test } from "@playwright/test";

test("introduces Lluc in the hero and links to the AI section", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Lluc Bosch\s*Ramis/ })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: /Lluc Bosch\s*Ramis/ })).toBeInViewport();
  const portrait = page.locator(".hero-redesign__portrait img");
  await expect(portrait).toHaveAttribute("alt", "Retrato de Lluc Bosch Ramis");
  await expect(portrait).toBeVisible();
  await expect(portrait).toBeInViewport();
  await expect(page.getByText("Dingus desde 07/2022", { exact: false })).toBeVisible();

  const cvLink = page.locator(".hero-redesign__actions").getByRole("link", { name: "Descargar CV" });
  await expect(cvLink).toBeInViewport();

  const aiCta = page.getByRole("link", { name: "Ver cómo trabajo con IA" });
  await expect(aiCta).toHaveAttribute("href", "#ia");
  await aiCta.click();

  await expect(page).toHaveURL(/#ia$/);
  await expect(page.getByRole("heading", { level: 2, name: "IA integrada en el proceso, no separada de la ingeniería." })).toBeVisible();
});

test("keeps the hero and CV visible without horizontal overflow at 390 px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Lluc Bosch\s*Ramis/ })).toBeInViewport();
  await expect(page.locator(".hero-redesign__portrait img")).toBeInViewport();
  await expect(page.locator(".hero-redesign__lead")).toBeInViewport();
  await expect(page.locator(".hero-redesign__actions").getByRole("link", { name: "Descargar CV" })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("shows a clear keyboard focus ring on the skip link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
  const focusStyle = await page.getByRole("link", { name: "Saltar al contenido" }).evaluate((element) => ({
    style: getComputedStyle(element).outlineStyle,
    width: getComputedStyle(element).outlineWidth,
  }));
  expect(focusStyle.style).not.toBe("none");
  expect(Number.parseFloat(focusStyle.width)).toBeGreaterThanOrEqual(2);
});

test("offers a downloadable CV", async ({ page, request }) => {
  await page.goto("/");

  const cvLink = page.getByRole("link", { name: "Descargar CV" }).first();
  await expect(cvLink).toHaveAttribute("href", "/cv-lluc-bosch-ramis.pdf");
  await expect(cvLink).toHaveAttribute("download", "");

  const response = await request.get("/cv-lluc-bosch-ramis.pdf");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("presents Futmondo as a personal project with public evidence", async ({ page }) => {
  await page.goto("/#futmondo-bot");

  const project = page.locator("#futmondo-bot");
  await expect(project.getByText("Proyecto personal", { exact: true })).toBeVisible();
  await expect(project.getByRole("heading", { name: "Futmondo Telegram Bot" })).toBeVisible();
  await expect(project.getByText("Impacto demostrado", { exact: true })).toBeVisible();
  await expect(project.getByRole("link", { name: "Ver código" })).toHaveAttribute(
    "href",
    "https://github.com/lluc898/futmondojobs",
  );
  await expect(project.getByRole("link", { name: "Ver CI" })).toHaveAttribute(
    "href",
    "https://github.com/lluc898/futmondojobs/actions/workflows/ci.yml",
  );
});

test("persists the selected color theme", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.reload();

  const themeToggle = page.getByRole("button", { name: "Activar modo oscuro" });
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await themeToggle.click();

  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.getByRole("button", { name: "Activar modo claro" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
