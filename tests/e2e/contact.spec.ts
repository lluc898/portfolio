import { expect, test } from "@playwright/test";

test("preserves the contact destinations and CV download", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contacto");
  await expect(contact.getByRole("link", { name: /lluc\.bosch@gmail\.com/ })).toHaveAttribute("href", "mailto:lluc.bosch@gmail.com");
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/lluc-bosch-ramis-80959b213/");
  await expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/lluc898");
  const download = contact.getByRole("link", { name: /Descargar CV/ });
  await expect(download).toHaveAttribute("href", "/cv-lluc-bosch-ramis.pdf");
  await expect(download).toHaveAttribute("download", "");
});

test("copies the email and announces success", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copiar email" }).click();
  await expect(page.locator("#email-copy-status")).toHaveText("Email copiado al portapapeles");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("lluc.bosch@gmail.com");
});
