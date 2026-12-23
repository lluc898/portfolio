// The track wraps the whole block (its first child, the stage). Any extra scroll distance is
// reserved below the stage, outside its background, and the stage stays pinned while the
// steps advance, so the block is never shown with an empty area inside it.
const flows = [...document.querySelectorAll<HTMLElement>("[data-scroll-track]")].map((track) => {
  const stage = track.firstElementChild as HTMLElement;
  const list = stage.matches("[data-scroll-flow]")
    ? stage as HTMLOListElement
    : stage.querySelector<HTMLOListElement>("[data-scroll-flow]")!;
  return {
    track,
    stage,
    list,
    steps: [...list.querySelectorAll<HTMLLIElement>(":scope > li")].map((element) => ({
      element,
      progress: Number.NaN,
    })),
    starts: [] as number[],
    height: 0,
    start: 0,
    distance: 0,
    extra: 0,
    pin: 0,
  };
});

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const touchInput = window.matchMedia("(pointer: coarse)");
const header = document.querySelector<HTMLElement>(".site-header");
const scrollDistanceMultiplier = 3.6;
const mobileToolbarAllowance = 120;
// Gap between the header and a pinned stage; matches the sticky asides (top: 6rem).
const stageGap = 24;
let viewportWidth = 0;
let viewportHeight = 0;
let frame = 0;
let needsMeasurement = true;

function measure() {
  const { innerWidth, innerHeight } = window;
  // Keep the track geometry stable as mobile browser controls expand or collapse.
  if (
    !touchInput.matches || innerWidth !== viewportWidth
    || Math.abs(innerHeight - viewportHeight) > mobileToolbarAllowance
  ) {
    viewportWidth = innerWidth;
    viewportHeight = innerHeight;
  }
  const viewport = viewportHeight;
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const visibleHeight = Math.max(0, viewport - headerHeight);

  for (const flow of flows) {
    const stageBounds = flow.stage.getBoundingClientRect();
    const { top, height } = flow.list.getBoundingClientRect();
    const last = flow.steps.length - 1;
    const bounds = flow.steps.map(({ element }) => element.getBoundingClientRect());
    // A horizontal row shares the available scroll distance among its steps.
    const horizontal = last > 0 && bounds[0].top === bounds[last].top;
    flow.starts = bounds.map((rect, index) => horizontal
      ? index * height / bounds.length
      : rect.top - top + Math.min(14, rect.height / 2));

    const first = flow.starts[0];
    const span = height - first;
    const distance = span * scrollDistanceMultiplier;
    // Both offsets are relative to the stage, so a pinned stage does not change them.
    const listTop = top - stageBounds.top;
    const listBottom = listTop + height;
    // Pin below the header. A stage taller than the view keeps its whole list in view
    // or, if that is not possible either, keeps its bottom edge on the viewport bottom.
    flow.pin = headerHeight + Math.min(
      stageGap,
      Math.max(visibleHeight - stageBounds.height, visibleHeight - listBottom - stageGap),
    );
    // The first step starts before the stage pins, while the page still moves it.
    const entryLine = Math.max(
      flow.pin + listTop + first,
      Math.min(viewport * 0.6 + (distance - span) / 2, viewport - Math.min(48, visibleHeight / 4)),
    );
    const visibleBottom = headerHeight + Math.min(bounds[last].height + 16, visibleHeight);

    flow.height = height;
    flow.start = listTop + first - entryLine;
    flow.distance = distance;
    // Reserve only the distance that cannot fit while the first and last steps are visible.
    flow.extra = Math.max(0, distance - (entryLine + span - visibleBottom));
  }

  for (const { track, stage, extra, pin } of flows) {
    track.style.setProperty("--flow-extra", `${extra}px`);
    stage.style.setProperty("--flow-pin", `${pin}px`);
  }
  needsMeasurement = false;
}

function update() {
  frame = 0;
  if (needsMeasurement) measure();
  const distances = flows.map(({ track, start }) => -track.getBoundingClientRect().top - start);

  // Read every track before updating step states and connector transforms.
  flows.forEach((flow, flowIndex) => {
    const { steps, starts, height } = flow;
    const traveled = distances[flowIndex];
    const point = starts[0] + traveled / scrollDistanceMultiplier;
    steps.forEach((step, index) => {
      const start = starts[index];
      const end = starts[index + 1] ?? height;
      // Negative values mark pending steps. Zero is the start of the active step.
      const progress = point < start ? -1 : Math.min(1, (point - start) / (end - start));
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

function scheduleMeasurement() {
  needsMeasurement = true;
  schedule();
}

function syncMotion() {
  if (motion.matches) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", scheduleMeasurement);
    window.removeEventListener("pageshow", scheduleMeasurement);
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const flow of flows) {
      flow.track.style.removeProperty("--flow-extra");
      flow.stage.style.removeProperty("--flow-pin");
      for (const step of flow.steps) {
        step.progress = Number.NaN;
        delete step.element.dataset.phase;
        step.element.removeAttribute("aria-current");
        step.element.style.removeProperty("--progress");
      }
    }
  } else {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", scheduleMeasurement);
    window.addEventListener("pageshow", scheduleMeasurement);
    resizeObserver?.observe(document.body);
    if (header) resizeObserver?.observe(header);
    for (const { stage } of flows) resizeObserver?.observe(stage);
    scheduleMeasurement();
  }
}

const resizeObserver = flows.length && "ResizeObserver" in window
  ? new ResizeObserver(scheduleMeasurement)
  : undefined;

if (flows.length) {
  syncMotion();
  motion.addEventListener("change", syncMotion);
}

export {};
