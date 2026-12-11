import { expect, test } from "@playwright/test";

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

test("plays and replays the agent flow", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const flow = page.locator("#agent-flow");
  await flow.getByRole("heading").first().scrollIntoViewIfNeeded();
  await expect(flow).toHaveAttribute("data-state", "done", { timeout: 4000 });

  await page.getByRole("button", { name: "Repetir el flujo" }).click();
  await expect(flow).toHaveAttribute("data-state", "playing");
  await expect(flow).toHaveAttribute("data-state", "done", { timeout: 4000 });

  const run = page.locator("#portfolio-run");
  await run.locator("time").first().scrollIntoViewIfNeeded();
  await expect(run).toHaveAttribute("data-state", "done", { timeout: 3000 });
});

test("shows all steps with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");

  for (const id of ["agent-flow", "portfolio-run"]) {
    await expect(page.locator(`#${id}`)).toHaveAttribute("data-state", "done");
    await expect(page.locator(`[data-sequence-replay][aria-controls="${id}"]`)).toBeHidden();
  }
});
