const flows = [...document.querySelectorAll<HTMLOListElement>("[data-scroll-flow]")].map((list) => ({
  list,
  steps: [...list.querySelectorAll<HTMLLIElement>(":scope > li")].map((element) => ({
    element,
    progress: Number.NaN,
  })),
}));

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const scrollDistanceMultiplier = 1.78;
let frame = 0;

function readProgress({ list, steps }: (typeof flows)[number], readingLine: number) {
  const { top, bottom } = list.getBoundingClientRect();
  const center = (top + bottom) / 2;
  // Stretch the scroll range around the list's center using its existing layout.
  const progressLine = center + (readingLine - center) / scrollDistanceMultiplier;
  if (progressLine < top) return steps.map(() => -1);
  if (progressLine >= bottom) return steps.map(() => 1);

  const bounds = steps.map(({ element }) => element.getBoundingClientRect());
  // A horizontal row shares the available scroll distance among its steps.
  const horizontal = bounds.length > 1 && bounds[0].top === bounds[bounds.length - 1].top;
  const starts = bounds.map((rect, index) => horizontal
    ? top + index * (bottom - top) / steps.length
    : rect.top + Math.min(14, rect.height / 2));

  return starts.map((start, index) => {
    const end = starts[index + 1] ?? bottom;
    // Negative values mark pending steps. Zero is the start of the active step.
    if (progressLine < start) return -1;
    return Math.min(1, (progressLine - start) / (end - start));
  });
}

function update() {
  frame = 0;
  const readingLine = window.innerHeight * 0.6;
  const progressByFlow = flows.map((flow) => readProgress(flow, readingLine));

  // Measure every list before writing any state or connector transforms.
  flows.forEach(({ steps }, flowIndex) => {
    steps.forEach((step, index) => {
      const progress = progressByFlow[flowIndex][index];
      if (step.progress === progress) return;
      step.progress = progress;

      const phase = progress < 0 ? "pending" : progress < 1 ? "running" : "completed";
      if (step.element.dataset.phase !== phase) {
        step.element.dataset.phase = phase;
        if (phase === "running") step.element.setAttribute("aria-current", "step");
        else step.element.removeAttribute("aria-current");
      }
      step.element.style.setProperty("--progress", String(Math.max(0, progress)));
    });
  });
}

function schedule() {
  if (!frame && !motion.matches) frame = requestAnimationFrame(update);
}

function syncMotion() {
  if (motion.matches) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("pageshow", schedule);
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const { steps } of flows) {
      for (const step of steps) {
        step.progress = Number.NaN;
        delete step.element.dataset.phase;
        step.element.removeAttribute("aria-current");
        step.element.style.removeProperty("--progress");
      }
    }
  } else {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    resizeObserver?.observe(document.body);
    schedule();
  }
}

const resizeObserver = flows.length && "ResizeObserver" in window
  ? new ResizeObserver(schedule)
  : undefined;

if (flows.length) {
  syncMotion();
  motion.addEventListener("change", syncMotion);
}

export {};
