const flows = [...document.querySelectorAll<HTMLElement>("[data-scroll-track]")].map((track) => {
  const list = track.querySelector<HTMLOListElement>(":scope > [data-scroll-flow]")!;
  return {
    track,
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
    offset: 0,
  };
});

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const touchInput = window.matchMedia("(pointer: coarse)");
const header = document.querySelector<HTMLElement>(".site-header");
const scrollDistanceMultiplier = 3.6;
const mobileToolbarAllowance = 120;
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
    const entryLine = Math.min(
      viewport * 0.6 + (distance - span) / 2,
      viewport - Math.min(48, visibleHeight / 4),
    );
    const visibleBottom = headerHeight + Math.min(bounds[last].height + 16, visibleHeight);
    const listTop = top - flow.track.getBoundingClientRect().top - flow.offset;

    flow.height = height;
    flow.start = listTop + first - entryLine;
    flow.distance = distance;
    // Reserve only the distance that cannot fit while the first and last steps are visible.
    flow.extra = Math.max(0, distance - (entryLine + span - visibleBottom));
  }

  for (const { track, extra } of flows) {
    track.style.setProperty("--flow-extra", `${extra}px`);
  }
  needsMeasurement = false;
}

function update() {
  frame = 0;
  if (needsMeasurement) measure();
  const distances = flows.map(({ track, start }) => -track.getBoundingClientRect().top - start);

  // Read every track before moving lists or updating connector transforms.
  flows.forEach((flow, flowIndex) => {
    const { list, steps, starts, height, distance, extra } = flow;
    const traveled = distances[flowIndex];
    const offset = extra * Math.min(1, Math.max(0, traveled / distance));
    if (offset !== flow.offset) {
      flow.offset = offset;
      list.style.setProperty("--flow-offset", offset ? `0 ${offset}px` : "none");
    }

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

function keepFocusInView(event: FocusEvent) {
  const target = event.target as HTMLElement;
  const flow = flows.find(({ list }) => list.contains(target));
  if (!flow?.extra) return;

  requestAnimationFrame(() => {
    if (motion.matches || document.activeElement !== target) return;
    const bounds = target.getBoundingClientRect();
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    if (bounds.top >= headerBottom && bounds.bottom <= window.innerHeight) return;

    // Account for how far the list will move during the browser's focus scroll.
    const center = (headerBottom + window.innerHeight) / 2;
    const ordinaryScroll = window.scrollY + bounds.top + bounds.height / 2 - flow.offset - center;
    const start = window.scrollY + flow.track.getBoundingClientRect().top + flow.start;
    const visibleSpan = Math.max(1, flow.distance - flow.extra);
    const ratio = Math.min(1, Math.max(0, (ordinaryScroll - start) / visibleSpan));
    window.scrollTo({ top: ordinaryScroll + flow.extra * ratio, behavior: "instant" });
  });
}

function syncMotion() {
  if (motion.matches) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", scheduleMeasurement);
    window.removeEventListener("pageshow", scheduleMeasurement);
    document.removeEventListener("focusin", keepFocusInView);
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const flow of flows) {
      flow.track.style.removeProperty("--flow-extra");
      flow.list.style.removeProperty("--flow-offset");
      flow.offset = 0;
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
    document.addEventListener("focusin", keepFocusInView);
    resizeObserver?.observe(document.body);
    if (header) resizeObserver?.observe(header);
    for (const { list } of flows) resizeObserver?.observe(list);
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
