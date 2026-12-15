import { expect, test } from "@playwright/test";

const locales = [
  { path: "/", title: "ViajerosHub · proyecto personal", notice: /Entorno de pruebas compartido/, more: /Más proyectos en GitHub/, repoRelation: "ViajerosHub (repositorio público «nomads» en GitHub)" },
  { path: "/en", title: "ViajerosHub · personal project", notice: /A shared project test environment/, more: /More projects on GitHub/, repoRelation: "ViajerosHub (public GitHub repository “nomads”)" },
];

test("shows the ViajerosHub case, demo notice and source screenshots in both languages", async ({ page }) => {
  for (const { path, title, notice, more, repoRelation } of locales) {
    await page.goto(path);
    const nomads = page.locator("#proyectos > article#nomads");
    await expect(page.locator("#proyectos article")).toHaveCount(1);
    await expect(nomads).toHaveCount(1);
    await expect(nomads.getByRole("heading", { name: title, level: 2 })).toBeVisible();
    await expect(nomads.locator(".nomads-lead")).toContainText(repoRelation);
    await expect(nomads.locator('a[href="https://github.com/lluc898/nomads"]')).toBeVisible();
    await expect(nomads.locator('a[href="https://viajes.llucbosch.com"]')).toBeVisible();
    await expect(nomads.getByText(notice)).toBeVisible();
    await expect(nomads.getByRole("link", { name: more })).toHaveAttribute("href", "https://github.com/lluc898");
    await expect(nomads.locator(".nomads-stage img[loading=lazy][decoding=async][width][height]")).toHaveCount(2);
    await expect(nomads.locator(".nomads-browser img")).toHaveAttribute("sizes", "(min-width: 64rem) 46rem, 100vw");
    await expect(nomads.locator(".nomads-phone img")).toHaveAttribute("sizes", "(min-width: 48rem) 12rem, 60vw");
    await expect(nomads.locator("[data-audit-count]")).toHaveText(/^\d+$/);
    await expect(nomads.locator(".nomads-totals time")).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
    await expect(nomads.locator(".nomads-callout a")).toHaveAttribute("href", "#ia");
  }
});

test("follows the architecture layers in scroll order", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const diagram = page.locator("#nomads-arch");
  await expect(diagram.locator(".nomads-arch__label")).toHaveText(["Clientes", "Paquetes", "Base"]);
  await expect(diagram.locator(".nomads-arch__nodes li")).toHaveCount(7);
  await expect(diagram.getByRole("link", { name: /diagrama de arquitectura/ }))
    .toHaveAttribute("href", "https://github.com/lluc898/nomads#arquitectura");
  const packages = diagram.locator(".nomads-arch__layer").nth(1);
  await packages.evaluate((element) => {
    const { top, height } = element.getBoundingClientRect();
    window.scrollBy({ top: top + height / 2 - window.innerHeight * 0.58, behavior: "instant" });
  });
  await expect(packages).toHaveAttribute("aria-current", "step");
  await expect(diagram.locator(".nomads-arch__layer").first()).toHaveAttribute("data-phase", "completed");
});
