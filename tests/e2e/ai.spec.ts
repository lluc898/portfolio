import { expect, test } from "@playwright/test";
import { scrollToFlowStep } from "./scroll-flow";

test("explains Lluc's role and shows the seven steps in order", async ({ page }) => {
  await page.goto("/");

  const order = await page.locator("main > section[id]").evaluateAll((sections) => sections.map(({ id }) => id));
  expect(order).toEqual(["inicio", "ia", "experiencia", "proyectos", "contacto"]);

  const roles = page.locator("#ai-roles");
  await expect(roles.getByRole("heading")).toHaveText("Qué hago yo / qué hacen los agentes");
  await expect(roles.getByRole("list")).toHaveCount(2);
  await expect(roles.getByRole("listitem")).toHaveCount(6);

  const steps = page.locator("#agent-flow > li");
  await expect(steps.getByRole("heading")).toHaveText([
    "Cola", "Tech Lead", "Developer", "Reviewer", "QA", "CI obligatoria", "Merge y despliegue",
  ]);
  await expect(steps.nth(1)).toContainText("Claude");
  await expect(steps.nth(2)).toContainText("Codex");
  await expect(page.getByText("Nunca force push", { exact: true })).toBeVisible();
});

test("links to both examples and the audit in ES and EN", async ({ page }) => {
  const expectedLinks = ["issues/25", "pull/27", "issues/29", "pull/31"];
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const timeline = page.locator("#nomads-task");
    for (const suffix of expectedLinks) {
      const link = timeline.locator(`a[href="https://github.com/lluc898/nomads/${suffix}"]`);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener noreferrer/);
    }

    const task = page.locator("#ia .ai-split--task");
    const taskText = await task.innerText();
    expect(taskText).not.toContain("`");
    expect(taskText).toMatch(path === "/" ? /Un agente encola los mismos filtros para la app móvil/ : /An agent queues the same filters for the mobile app/);
    const aiText = await page.locator("#ia").innerText();
    const platformPhrase = path === "/" ? /plataforma de orquestación/g : /orchestration platform/g;
    expect(aiText.match(platformPhrase)?.length ?? 0).toBeLessThanOrEqual(2);

    const dates = page.locator("#nomads-task time, #portfolio-run time");
    await expect(dates).toHaveCount(11);
    expect(await dates.evaluateAll((items) => items.every((item) => item.getAttribute("datetime")?.endsWith("Z")))).toBe(true);
    await expect(timeline.locator("time").first()).toContainText("10:59");
    await expect(page.locator("#portfolio-run a")).toHaveCount(4);

    const example = page.locator("figure.ai-spec");
    await expect(example).toContainText("review-portfolio");
    await expect(example.locator('a[href$="/docs/audits/2026-12-auditoria-portfolio.md"]')).toBeVisible();
    expect(await page.content()).not.toMatch(/recluiter|validación humana|human validation|respondo del resultado|own the outcome|24\/7|sin gasto/i);
  }
});

test("tracks every agent step in both directions and fills the connector as you scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const { route, pending, running, completed } of [
    { route: "/", pending: "Pendiente", running: "En curso", completed: "Completado" },
    { route: "/en", pending: "Pending", running: "In progress", completed: "Completed" },
  ]) {
    await page.goto(route);
    const flow = page.locator("#agent-flow");
    const steps = flow.locator(":scope > li");

    await expect(flow.locator('[data-phase="pending"]')).toHaveCount(7);
    await expect(steps.first().getByText(pending, { exact: true })).toBeVisible();
    await expect(steps.first().locator(".agent-flow__status")).toHaveAttribute("aria-hidden", "true");
    await expect(steps.last().getByRole("heading")).toBeVisible();
    const flowHeight = await flow.evaluate((element) => element.getBoundingClientRect().height);

    await scrollToFlowStep(steps.first());
    await expect(steps.first().getByText(running, { exact: true })).toBeVisible();
    const connectorFill = () => steps.first().evaluate((element) =>
      new DOMMatrixReadOnly(getComputedStyle(element, "::after").transform).d);
    const firstFill = await connectorFill();
    expect(firstFill).toBeGreaterThan(0);
    expect(firstFill).toBeLessThan(1);

    for (const index of [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0]) {
      await scrollToFlowStep(steps.nth(index));
      await expect(flow.locator('[data-phase="completed"]')).toHaveCount(index);
      await expect(steps.nth(index)).toHaveAttribute("aria-current", "step");
      await expect(flow.locator('[data-phase="pending"]')).toHaveCount(6 - index);
    }

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect(flow.locator('[data-phase="completed"]')).toHaveCount(7);
    await expect(steps.last().getByText(completed, { exact: true })).toBeVisible();
    await expect.poll(connectorFill).toBe(1);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(flow.locator('[data-phase="pending"]')).toHaveCount(7);
    await expect.poll(connectorFill).toBe(0);
    expect(await flow.evaluate((element) => element.getBoundingClientRect().height)).toBe(flowHeight);
    await expect(page.getByRole("button", { name: /repetir|replay/i })).toHaveCount(0);
  }
});

for (const route of ["/", "/en"]) {
  test(`doubles the visible scroll distance of all five flows on ${route}`, async ({ page }, testInfo) => {
    const viewport = testInfo.project.name === "mobile"
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 };
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const flows = page.locator("[data-scroll-flow]");
    await expect(flows).toHaveCount(5);
    await expect(flows.locator(":scope > li")).toHaveCount(24);
    await expect(flows.locator(':scope > li[data-phase="pending"]')).toHaveCount(24);

    for (const flow of await flows.all()) {
      const result = await flow.evaluate(async (list) => {
        const steps = [...list.querySelectorAll(":scope > li")];
        const first = steps[0];
        const last = steps[steps.length - 1];
        const track = list.closest("[data-scroll-track]")!.getBoundingClientRect();
        const bounds = list.getBoundingClientRect();
        const firstBounds = first.getBoundingClientRect();
        const horizontal = firstBounds.top === last.getBoundingClientRect().top;
        const firstOffset = horizontal ? 0 : firstBounds.top - bounds.top + Math.min(14, firstBounds.height / 2);
        // Production at 1d834a9 stretched the first-to-last span by 1.78 around its center.
        const productionDistance = (bounds.height - firstOffset) * 1.78;

        const scroll = async (top: number) => {
          window.scrollTo({ top, behavior: "instant" });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        };
        const boundary = async (reached: () => boolean, low: number, high: number) => {
          while (low < high) {
            const middle = Math.floor((low + high) / 2);
            await scroll(middle);
            if (reached()) high = middle;
            else low = middle + 1;
          }
          await scroll(low);
          return scrollY;
        };

        const header = document.querySelector(".site-header")!;
        const low = Math.max(0, Math.floor(track.top + scrollY - innerHeight));
        const high = Math.ceil(track.bottom + scrollY);
        const start = await boundary(() => first.getAttribute("data-phase") !== "pending", low, high);
        const started = first.getAttribute("aria-current") === "step";
        const marker = first.querySelector(".flow-node")!.getBoundingClientRect();
        const firstVisible = marker.top >= header.getBoundingClientRect().bottom && marker.bottom <= innerHeight;
        const end = await boundary(() => last.getAttribute("data-phase") === "completed", start, high);
        const lastBounds = last.getBoundingClientRect();
        const lastVisible = lastBounds.top >= header.getBoundingClientRect().bottom && lastBounds.bottom <= innerHeight;
        const completed = steps.every((step) => step.getAttribute("data-phase") === "completed");
        await scroll(start - 2);
        const reset = steps.every((step) => step.getAttribute("data-phase") === "pending");

        return { productionDistance, distance: end - start, started, firstVisible, lastVisible, completed, reset };
      });

      expect(result.distance / result.productionDistance).toBeGreaterThanOrEqual(2);
      expect(result).toMatchObject({ started: true, firstVisible: true, lastVisible: true, completed: true, reset: true });
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
  });
}

test.describe("touch viewport", () => {
  test.use({ hasTouch: true });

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

test("keeps focused evidence links visible while the timeline moves", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const flow = page.locator("#portfolio-run [data-scroll-flow]");
  await expect(flow.locator(':scope > li[data-phase="pending"]')).toHaveCount(5);

  const link = flow.getByRole("link").last();
  await link.focus();
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate((element) => {
    const { top, bottom } = element.getBoundingClientRect();
    const header = document.querySelector(".site-header")!;
    return top >= header.getBoundingClientRect().bottom && bottom <= innerHeight;
  })).toBe(true);
});

test("distinguishes all three states in the evidence timelines and integration", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  for (const id of ["portfolio-run", "nomads-task", "integration-steps"]) {
    const steps = page.locator(`#${id} [data-scroll-flow] > li, #${id}[data-scroll-flow] > li`);
    const step = steps.nth(1);
    const marker = step.locator(".flow-node");
    const markerShape = () => marker.evaluate((element) => {
      const check = getComputedStyle(element, "::after");
      return {
        checkOpacity: check.content === "none" ? "0" : check.opacity,
        outline: getComputedStyle(element).outlineStyle,
      };
    });

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(step).toHaveAttribute("data-phase", "pending");
    await expect.poll(markerShape).toEqual({ checkOpacity: "0", outline: "none" });
    const pendingBackground = await marker.evaluate((element) => getComputedStyle(element).backgroundColor);

    // Its midpoint also works when the three integration steps share a horizontal row.
    await scrollToFlowStep(step);
    await expect(steps.first()).toHaveAttribute("data-phase", "completed");
    await expect(step).toHaveAttribute("aria-current", "step");
    await expect(steps.nth(2)).toHaveAttribute("data-phase", "pending");
    await expect.poll(markerShape).toEqual({ checkOpacity: "0", outline: "solid" });

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect(step).toHaveAttribute("data-phase", "completed");
    await expect.poll(markerShape).toEqual({ checkOpacity: "1", outline: "none" });
    expect(await marker.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe(pendingBackground);
  }
});
