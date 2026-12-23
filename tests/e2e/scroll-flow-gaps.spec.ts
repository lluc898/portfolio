import { expect, test, type Page } from "@playwright/test";

// Issue #36: scrolling through a flow left part of its block empty, because the extra
// scroll distance was reserved inside the block and the list slid down within it.
async function expectFilledFlows(page: Page, route: string) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(route);
  await page.evaluate(() => document.fonts.ready);
  const flows = page.locator("[data-scroll-flow]");
  await expect(flows).toHaveCount(5);

  for (const flow of await flows.all()) {
    const result = await flow.evaluate(async (list) => {
      const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const track = list.closest<HTMLElement>("[data-scroll-track]")!;
      // The visual block: the card or panel that draws the flow, or the list when it has none.
      const block = list.closest<HTMLElement>(".card, .nomads-arch") ?? list;
      const header = document.querySelector(".site-header")!;
      const steps = [...list.querySelectorAll<HTMLElement>(":scope > li")];
      const id = block.id || list.id;

      const trackTop = track.getBoundingClientRect().top + scrollY;
      const from = Math.max(0, Math.floor(trackTop - innerHeight));
      const to = Math.min(
        document.documentElement.scrollHeight - innerHeight,
        Math.ceil(trackTop + track.getBoundingClientRect().height),
      );
      const positions: number[] = [];
      for (let top = from; top <= to; top += 48) positions.push(top);

      const drift = { top: [Infinity, -Infinity], bottom: [Infinity, -Infinity] };
      const record = (key: "top" | "bottom", value: number) => {
        drift[key] = [Math.min(drift[key][0], value), Math.max(drift[key][1], value)];
      };
      const hiddenRunning: number[] = [];
      const phasesAt = new Map<number, string>();
      const visit = async (top: number, direction: "down" | "up") => {
        window.scrollTo({ top, behavior: "instant" });
        await frame();
        const blockBounds = block.getBoundingClientRect();
        const listBounds = list.getBoundingClientRect();
        record("top", listBounds.top - blockBounds.top);
        record("bottom", blockBounds.bottom - listBounds.bottom);
        const headerBottom = header.getBoundingClientRect().bottom;
        for (const step of steps) {
          if (step.dataset.phase !== "running") continue;
          const node = step.querySelector(".flow-node")!.getBoundingClientRect();
          if (node.top < headerBottom - 1 || node.bottom > innerHeight + 1) hiddenRunning.push(scrollY);
        }
        const phases = steps.map((step) => step.dataset.phase).join(",");
        if (direction === "down") phasesAt.set(scrollY, phases);
        else if (phasesAt.has(scrollY) && phasesAt.get(scrollY) !== phases) return `${scrollY}: ${phasesAt.get(scrollY)} ≠ ${phases}`;
        return "";
      };

      for (const top of positions) await visit(top, "down");
      const completed = steps.every((step) => step.dataset.phase === "completed");
      const mismatches: string[] = [];
      for (const top of positions.toReversed()) {
        const mismatch = await visit(top, "up");
        if (mismatch) mismatches.push(mismatch);
      }
      const pending = steps.every((step) => step.dataset.phase === "pending");

      return {
        id,
        // The reserved scroll distance must lie outside the block's background.
        reserveOutsideBlock: track.contains(block),
        // The list never moves inside its block, so no empty band can open in it.
        insetDrift: Math.round(Math.max(drift.top[1] - drift.top[0], drift.bottom[1] - drift.bottom[0])),
        hiddenRunning: hiddenRunning.length,
        completed,
        pending,
        mismatches,
      };
    });

    expect(result).toEqual({
      id: result.id,
      reserveOutsideBlock: true,
      insetDrift: 0,
      hiddenRunning: 0,
      completed: true,
      pending: true,
      mismatches: [],
    });
  }
}

for (const route of ["/", "/en"]) {
  test(`keeps every flow block filled while scrolling forward and back on ${route}`, async ({ page }) => {
    await expectFilledFlows(page, route);
  });

  // At 360 × 640 most blocks are taller than the view, so they glide while pinned.
  test(`keeps tall flow blocks filled on a small phone on ${route}`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "Only phones have blocks taller than the view.");
    await page.setViewportSize({ width: 360, height: 640 });
    await expectFilledFlows(page, route);
  });

  // A landscape phone lays the Booking → GIATA steps out as one row inside a block
  // taller than the view: the gliding block must keep that row below the header.
  test(`keeps flow blocks filled on a landscape phone on ${route}`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "Only phones have landscape blocks taller than the view.");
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
  await expect(stages).toHaveCount(5);
  await expect.poll(() => stages.evaluateAll((items) => items.map((item) => getComputedStyle(item).position)))
    .toEqual(Array(5).fill("sticky"));

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => stages.evaluateAll((items) => items.map((item) => getComputedStyle(item).position)))
    .not.toContain("sticky");
  await expect.poll(() => page.locator("[data-scroll-track]").evaluateAll((tracks) =>
    tracks.every((track) => track.getBoundingClientRect().height === track.firstElementChild!.getBoundingClientRect().height))).toBe(true);
});
