import { expect, test } from "@playwright/test";

test("switches from Spanish to the complete English version and keeps the section", async ({ page }) => {
  await page.goto("/#proyectos");

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("#caso-integraciones .experience-label").first()).toHaveText("Caso profesional (detalles internos omitidos) · Booking → GIATA");
  const englishLink = page.getByRole("link", { name: "View this page in English" });
  await expect(englishLink).toHaveAttribute("hreflang", "en");
  await expect(englishLink).toHaveAttribute("href", "/en#proyectos");
  await englishLink.click();

  await expect(page).toHaveURL(/\/en#proyectos$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 2, name: "ViajerosHub · personal project" })).toBeVisible();
  await expect(page.locator("#caso-integraciones .experience-label").first()).toHaveText("Professional case (internal details omitted) · Booking → GIATA");
  await expect(page.locator("#nomads").getByText(/A shared project test environment/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Enable dark mode" })).toBeVisible();
});

test("publishes reciprocal language metadata and returns to Spanish", async ({ page }) => {
  await page.goto("/en#ia");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://llucbosch.com/en");
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute("href", "https://llucbosch.com/");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", "https://llucbosch.com/en");

  const spanishLink = page.getByRole("link", { name: "Ver esta página en español" });
  await expect(spanishLink).toHaveAttribute("href", "/#ia");
  await spanishLink.click();

  await expect(page).toHaveURL(/\/#ia$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 2, name: "Equipos de agentes de IA, con ingeniería alrededor." })).toBeVisible();
});

test("keeps the ES and EN page structure in sync", async ({ page }) => {
  const snapshot = () => page.evaluate(() => ({
    counts: Object.fromEntries(["h2", "h3", "a[href]", "img"].map((selector) => [selector, document.querySelectorAll(selector).length])),
    flowSteps: document.querySelectorAll("[data-scroll-flow] > li").length,
    sections: [...document.querySelectorAll("section[id]")].map(({ id }) => id),
  }));

  await page.goto("/");
  const spanish = await snapshot();
  expect(spanish.flowSteps).toBeGreaterThan(0);
  await page.goto("/en");
  expect(await snapshot()).toEqual(spanish);
});
