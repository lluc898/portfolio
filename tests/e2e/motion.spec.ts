import { expect, test, type Page } from "@playwright/test";

async function expectCompletedMarkers(page: Page) {
  const steps = page.locator("[data-scroll-flow] > li");
  const markerCounts = await steps.evaluateAll((items) => items.map((item) =>
    [...item.querySelectorAll(".flow-node")].filter((marker) =>
      getComputedStyle(marker, "::after").content !== "none"
      && getComputedStyle(marker, "::after").opacity === "1"
      && getComputedStyle(marker).outlineStyle === "none").length,
  ));
  expect(markerCounts.length).toBeGreaterThan(0);
  expect(markerCounts).toEqual(markerCounts.map(() => 1));
}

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

test("keeps both languages and all flows static with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    await expect.poll(() => page.locator("[data-reveal]").evaluateAll((elements) =>
      elements.every((element) => {
        const { opacity, transform } = getComputedStyle(element);
        return opacity === "1" && transform === "none";
      }))).toBe(true);
    await expect(page.locator("[data-scroll-flow]")).toHaveCount(5);
    await expect(page.locator("[data-scroll-flow] > li[data-phase]")).toHaveCount(0);
    await expect.poll(() => page.locator("[data-scroll-track]").evaluateAll((tracks) =>
      tracks.every((track) => track.getBoundingClientRect().height === track.firstElementChild!.getBoundingClientRect().height)
    )).toBe(true);
    await expectCompletedMarkers(page);
    const completeLabel = route === "/" ? "Completado" : "Completed";
    await expect(page.locator("#agent-flow > li").first().getByText(completeLabel, { exact: true })).toBeVisible();
    await expect(page.locator("#nomads-arch").getByText(completeLabel, { exact: true }).filter({ visible: true })).toHaveCount(3);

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
  await expect(heading).toHaveCSS("opacity", "1");
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveClass(/is-entering/);
  await expect(heading).toHaveCSS("opacity", "1");
});

test("restores the static diagram when the system preference changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const flow = page.locator("#agent-flow");
  await expect(flow.locator('[data-phase="pending"]')).toHaveCount(7);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(flow.locator("[data-phase]")).toHaveCount(0);
  await expect(flow).toHaveCSS("translate", "none");
  await expect(flow.getByText("Completado", { exact: true }).filter({ visible: true })).toHaveCount(7);
  await expectCompletedMarkers(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(flow.locator('[data-phase="pending"]')).toHaveCount(7);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps content and all evidence flows visible", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { name: "Teams of AI agents, wrapped in engineering." })).toBeVisible();
    await expect(page.locator("#agent-flow > li")).toHaveCount(7);
    await expect(page.locator("#portfolio-run")).toBeVisible();
    await expect(page.locator("#nomads-arch").getByText("Completed", { exact: true }).filter({ visible: true })).toHaveCount(3);
    await expect(page.locator("#integration-steps")).toBeVisible();
    await expect(page.locator("[data-scroll-flow] > li[data-phase]")).toHaveCount(0);
    await expect(page.locator("#agent-flow").getByText("Completed", { exact: true }).filter({ visible: true })).toHaveCount(7);
    await expectCompletedMarkers(page);
    await expect(page.locator("#ia .section-head")).toHaveCSS("opacity", "1");
  });
});
