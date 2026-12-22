import type { Locator } from "@playwright/test";

export async function scrollToFlowStep(step: Locator, offset = 0) {
  await step.evaluate((element, distance) => {
    const list = element.parentElement!.getBoundingClientRect();
    const { top, height } = element.getBoundingClientRect();
    const center = list.top + list.height / 2;
    const midpoint = top + height / 2;
    const scrollOffset = center + (midpoint - center) * 1.78 - window.innerHeight * 0.6;
    window.scrollBy({ top: scrollOffset + distance, behavior: "instant" });
  }, offset);
}
