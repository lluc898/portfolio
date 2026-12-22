import type { Locator } from "@playwright/test";

export async function scrollToFlowStep(step: Locator) {
  await step.evaluate(async (element) => {
    const track = element.closest("[data-scroll-track]")!.getBoundingClientRect();
    let low = Math.max(0, Math.floor(track.top + scrollY - innerHeight));
    let high = Math.ceil(track.bottom + scrollY);

    while (low <= high) {
      const top = Math.floor((low + high) / 2);
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      const phase = element.getAttribute("data-phase");
      const progress = Number((element as HTMLElement).style.getPropertyValue("--progress"));
      if (phase === "running" && progress >= 0.35 && progress <= 0.65) return;
      if (phase === "pending" || (phase === "running" && progress < 0.35)) low = top + 1;
      else high = top - 1;
    }

    throw new Error("Could not reach the active step.");
  });
}
