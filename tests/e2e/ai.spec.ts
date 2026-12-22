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

    const firstStepHeight = await steps.first().evaluate((element) => element.getBoundingClientRect().height);
    await scrollToFlowStep(steps.first(), 12);
    await expect.poll(async () => {
      const progressDelta = (await connectorFill()) - firstFill;
      return 12 / (progressDelta * firstStepHeight);
    }).toBeCloseTo(1.78, 1);
    await scrollToFlowStep(steps.first());
    await expect.poll(connectorFill).toBeCloseTo(firstFill);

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
