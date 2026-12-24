import { expect, test, type Page } from "@playwright/test";

async function expectFilledFlows(page: Page, route: string) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(route);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('[data-scroll-flow] > li[data-phase="pending"]')).toHaveCount(24);

  const result = await page.evaluate(async () => {
    const nextContent = [
      ["#agent-flow", ".ai-block:has(#portfolio-run)"],
      ["#portfolio-run [data-scroll-flow]", ".ai-split--task"],
      ["#nomads-task", ".ai-block:has(.ai-capabilities)"],
      ["#integration-steps", ".professional-experience__code"],
      ["#nomads-arch [data-scroll-flow]", ".nomads-block:has(#nomads-arch) .nomads-pair"],
    ];
    const flows = nextContent.map(([selector, next]) => {
      const list = document.querySelector(selector)!;
      const block = list.closest(".card, .nomads-arch") ?? list;
      const steps = [...list.querySelectorAll<HTMLElement>(":scope > li")];
      return { selector, list, block, next: document.querySelector(next)!, steps,
        drift: list.getBoundingClientRect().top - block.getBoundingClientRect().top };
    });
    const tracks = [...document.querySelectorAll("[data-scroll-track]")];
    const header = document.querySelector(".site-header")!;
    const end = document.documentElement.scrollHeight - innerHeight;
    const positions = Array.from({ length: Math.ceil(end / 96) }, (_, index) => index * 96);
    positions.push(end);

    const phasesAt = new Map<number, string>();
    const violations: string[] = [];
    const greatestGap = { pixels: 0, scroll: 0, block: "" };
    const record = (top: number, bottom: number, headerBottom: number, block: string) => {
      const pixels = Math.min(innerHeight, bottom) - Math.max(headerBottom, top);
      if (pixels > greatestGap.pixels) Object.assign(greatestGap, { pixels, scroll: scrollY, block });
    };
    const visit = async (position: number, returning: boolean) => {
      window.scrollTo({ top: position, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const headerBottom = header.getBoundingClientRect().bottom;
      const phases = [];
      for (const { selector, list, block, next, steps, drift } of flows) {
        const box = block.getBoundingClientRect();
        record(box.bottom, next.getBoundingClientRect().top, headerBottom, selector);
        if (Math.abs(list.getBoundingClientRect().top - box.top - drift) > 1) {
          violations.push(`List moved inside ${selector} at ${scrollY}`);
        }
        for (const step of steps) {
          phases.push(step.dataset.phase);
          if (step.dataset.phase !== "running") continue;
          const node = step.querySelector(".flow-node")!.getBoundingClientRect();
          if (node.top < headerBottom - 1 || node.bottom > innerHeight + 1) {
            violations.push(`Active node outside the viewport in ${selector} at ${scrollY}`);
          }
        }
      }
      for (const track of tracks) {
        record(track.firstElementChild!.getBoundingClientRect().bottom,
          track.getBoundingClientRect().bottom, headerBottom, "scroll reserve");
      }
      const state = phases.join(",");
      if (!returning) phasesAt.set(position, state);
      else if (phasesAt.get(position) !== state) violations.push(`Different phases on the way up at ${position}`);
    };
    for (const position of positions) await visit(position, false);
    const completed = flows.every(({ steps }) => steps.every((step) => step.dataset.phase === "completed"));
    for (const position of positions.toReversed()) await visit(position, true);
    const pending = flows.every(({ steps }) => steps.every((step) => step.dataset.phase === "pending"));
    return { greatestGap, violations: violations.slice(0, 10), completed, pending };
  });

  expect(result.greatestGap.pixels, JSON.stringify(result.greatestGap)).toBeLessThanOrEqual(120);
  expect(result.violations).toEqual([]);
  expect(result.completed).toBe(true);
  expect(result.pending).toBe(true);
}

for (const route of ["/", "/en"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const [width, height] of [[1440, 900], [390, 844], [375, 667]]) {
      test(`keeps flow gaps within 120 px on ${route} at ${width} × ${height} in ${colorScheme}`,
        async ({ page, isMobile }) => {
          test.skip(Boolean(isMobile) !== (width < 768), "Use the project for this viewport.");
          await page.setViewportSize({ width, height });
          await page.emulateMedia({ colorScheme });
          await expectFilledFlows(page, route);
        });
    }
  }

  test(`keeps flow blocks filled on a landscape phone on ${route}`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "Check the horizontal integration on a landscape phone.");
    await page.setViewportSize({ width: 800, height: 430 });
    await expectFilledFlows(page, route);
  });

  test(`keeps keyboard focus visible inside a gliding block on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const isInView = () => page.evaluate(() => {
      const { top, bottom } = document.activeElement!.getBoundingClientRect();
      return top >= document.querySelector(".site-header")!.getBoundingClientRect().bottom && bottom <= innerHeight;
    });

    // "Arquitectura · README" sits before the architecture block; its source link is at the bottom.
    const readme = page.getByRole("link", { name: route === "/" ? /^Arquitectura · README/ : /^Architecture · README/ });
    const source = page.locator("#nomads-arch figcaption a");
    await readme.focus();
    await page.keyboard.press("Tab");
    await expect(source).toBeFocused();
    await expect.poll(isInView, { timeout: 5_000 }).toBe(true);
    // Scrolling must have settled with the link still in view.
    await page.waitForTimeout(500);
    expect(await isInView()).toBe(true);

    await page.keyboard.press("Tab");
    await expect(source).not.toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(source).toBeFocused();
    await expect.poll(isInView, { timeout: 5_000 }).toBe(true);
    await page.keyboard.press("Shift+Tab");
    await expect(readme).toBeFocused();
    await expect.poll(isInView, { timeout: 5_000 }).toBe(true);
  });

  // Home or End pressed while the focus scroll is still running must win over the pending
  // focus adjustment, which would otherwise pull the page back to the link afterwards.
  for (const key of ["Home", "End"] as const) {
    test(`lets ${key} interrupt the focus adjustment in a gliding block on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 640 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const readme = page.getByRole("link", { name: route === "/" ? /^Arquitectura · README/ : /^Architecture · README/ });
      await readme.focus();
      await page.keyboard.press("Tab");
      await expect(page.locator("#nomads-arch figcaption a")).toBeFocused();
      await page.waitForTimeout(150);
      await page.keyboard.press(key);

      const expected = await page.evaluate((k) =>
        k === "Home" ? 0 : document.documentElement.scrollHeight - innerHeight, key);
      // ±1 px absorbs fractional page heights; a focus pull-back would move hundreds of px.
      const offset = async () => Math.abs(await page.evaluate(() => Math.round(scrollY)) - expected);
      await expect.poll(offset, { timeout: 5_000 }).toBeLessThanOrEqual(1);
      // Long enough for any pending adjustment to have run (it waits for the scroll to settle).
      await page.waitForTimeout(2_000);
      expect(await offset()).toBeLessThanOrEqual(1);
    });
  }
}

test("pins a flow block only while motion is allowed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const stages = page.locator("[data-scroll-track] > :first-child");
  await expect(stages).toHaveCount(3);
  await expect.poll(() => stages.evaluateAll((items) => items.map((item) => getComputedStyle(item).position)))
    .toEqual(Array(3).fill("sticky"));

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => stages.evaluateAll((items) => items.map((item) => getComputedStyle(item).position)))
    .not.toContain("sticky");
  await expect.poll(() => page.locator("[data-scroll-track]").evaluateAll((tracks) =>
    tracks.every((track) => track.getBoundingClientRect().height === track.firstElementChild!.getBoundingClientRect().height))).toBe(true);
});
