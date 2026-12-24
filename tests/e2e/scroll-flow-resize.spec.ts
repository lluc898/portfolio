import { expect, test } from "@playwright/test";
import { scrollToFlowStep } from "./scroll-flow";

test.describe("touch viewport", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("keeps the active flow stable when the browser bar changes the viewport height", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const flow = page.locator("#nomads-arch [data-scroll-flow]");
    await expect(flow.locator(':scope > li[data-phase="pending"]')).toHaveCount(3);

    await scrollToFlowStep(flow.locator(":scope > li").nth(1));
    const snapshot = () => flow.evaluate(async (list) => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return {
        height: innerHeight,
        scroll: scrollY,
        top: list.getBoundingClientRect().top,
        phases: [...list.children].map((step) => (step as HTMLElement).dataset.phase),
        progress: [...list.children].map((step) => Number((step as HTMLElement).style.getPropertyValue("--progress"))),
        pageHeight: document.documentElement.scrollHeight,
      };
    });

    const before = await snapshot();
    expect(before.phases).toEqual(["completed", "running", "pending"]);
    for (const height of [760, 844]) {
      await page.setViewportSize({ width: 390, height });
      const after = await snapshot();
      expect(after.height).toBe(height);
      expect(after.scroll).toBe(before.scroll);
      expect(Math.abs(after.top - before.top)).toBeLessThan(0.5);
      expect(after.phases).toEqual(before.phases);
      expect(after.pageHeight).toBe(before.pageHeight);
      for (const [index, progress] of after.progress.entries()) {
        expect(Math.abs(progress - before.progress[index])).toBeLessThan(0.001);
      }
    }
  });
});
