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
    listTop: 0,
    // Sticky offsets: a stage that fits keeps pinHigh; a taller one glides down to pinLow.
    pinHigh: 0,
    pinLow: 0,
    pin: Number.NaN,
    readingLine: 0,
    // Sticky offset that centres a horizontal row in the view; NaN for vertical lists.
    rowPin: Number.NaN,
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
    // A stage that fits pins below the header. A taller one always covers the visible area
    // while pinned: it glides from its top edge under the header to its bottom edge on the
    // viewport bottom, following the active step, unless its whole list already fits.
    const fits = stageBounds.height <= visibleHeight;
    flow.pinHigh = headerHeight + (fits ? Math.min(stageGap, visibleHeight - stageBounds.height) : 0);
    flow.pinLow = fits || listBottom + stageGap <= visibleHeight
      ? flow.pinHigh
      : headerHeight + visibleHeight - stageBounds.height;
    flow.listTop = listTop;
    // Every node of a horizontal row shares one line, so a gliding stage keeps the row
    // itself in view instead of following the progress point down the list height.
    flow.rowPin = horizontal ? headerHeight + (visibleHeight - height) / 2 - listTop : Number.NaN;
    // A gliding stage holds the active point on this line, low enough that the node of
    // even the tallest step stays below the header until the next step takes over.
    const tallestStep = Math.max(...flow.starts.map((start, index) => (flow.starts[index + 1] ?? height) - start));
    flow.readingLine = Math.min(
      viewport - stageGap,
      headerHeight + Math.max(visibleHeight / 2, tallestStep + stageGap),
    );
    // The first step starts before the stage pins, while the page still moves it.
    const entryLine = Math.max(
      flow.pinHigh + listTop + first,
      Math.min(viewport * 0.6 + (distance - span) / 2, viewport - Math.min(48, visibleHeight / 4)),
    );
    const visibleBottom = headerHeight + Math.min(bounds[last].height + 16, visibleHeight);

    flow.height = height;
    flow.start = listTop + first - entryLine;
    flow.distance = distance;
    // Reserve only the distance that cannot fit while the first and last steps are visible.
    flow.extra = Math.max(0, distance - (entryLine + span - visibleBottom));
  }

  for (const flow of flows) {
    flow.track.style.setProperty("--flow-extra", `${flow.extra}px`);
    flow.pin = Number.NaN;
  }
  needsMeasurement = false;
}

function update() {
  frame = 0;
  if (needsMeasurement) measure();
  const distances = flows.map(({ track, start }) => -track.getBoundingClientRect().top - start);

  // Read every track before updating step states and connector transforms.
  flows.forEach((flow, flowIndex) => {
    const { stage, steps, starts, height, listTop, pinHigh, pinLow, readingLine, rowPin } = flow;
    const traveled = distances[flowIndex];
    const point = starts[0] + traveled / scrollDistanceMultiplier;
    // Keep the active point (or the whole row) on the reading line while the band allows it.
    const target = Number.isNaN(rowPin) ? readingLine - listTop - point : rowPin;
    const pin = Math.round(Math.min(pinHigh, Math.max(pinLow, target)));
    if (pin !== flow.pin) {
      flow.pin = pin;
      stage.style.top = `${pin}px`;
    }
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

// The browser scrolls a focused element into view where it is when focus arrives, but a
// gliding stage keeps moving during that scroll, so the element can end up off screen.
// Once the scroll settles, move the page the least needed to show the element.
let focusCheck = 0;
// Keys that scroll the page on their own; Tab and Shift+Tab move focus instead.
const scrollKeys = new Set([
  "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ",
]);

function cancelFocusCheck() {
  cancelAnimationFrame(focusCheck);
  focusCheck = 0;
}

const userScrollEvents = ["wheel", "touchstart", "pointerdown"] as const;

// Any scroll the visitor starts wins over a pending focus adjustment.
function cancelOnScrollKey(event: KeyboardEvent) {
  if (scrollKeys.has(event.key)) cancelFocusCheck();
}

function keepFocusInView(event: FocusEvent) {
  const target = event.target as HTMLElement;
  const flow = flows.find(({ stage }) => stage.contains(target));
  if (!flow?.extra) return;
  cancelAnimationFrame(focusCheck);
  let lastY = Number.NaN;
  let stillFrames = 0;
  let frames = 0;

  const check = () => {
    if (motion.matches || document.activeElement !== target) return;
    stillFrames = window.scrollY === lastY ? stillFrames + 1 : 0;
    lastY = window.scrollY;
    if (stillFrames < 2 && ++frames < 90) {
      focusCheck = requestAnimationFrame(check);
      return;
    }

    const margin = 16;
    const top = () => (header?.getBoundingClientRect().bottom ?? 0) + margin;
    const bottom = () => window.innerHeight - margin;
    const placeAt = (y: number) => {
      window.scrollTo({ top: y, behavior: "instant" });
      update();
      return target.getBoundingClientRect();
    };
    const start = window.scrollY;
    const bounds = target.getBoundingClientRect();
    const below = bounds.bottom > bottom();
    if (!below && bounds.top >= top()) return;

    // The element only moves up as the page scrolls down, so search the nearest position.
    const max = document.documentElement.scrollHeight - window.innerHeight;
    let low = below ? start : 0;
    let high = below ? max : start;
    while (high - low > 1) {
      const middle = Math.round((low + high) / 2);
      const rect = placeAt(middle);
      if (below ? rect.bottom <= bottom() : rect.top >= top()) {
        if (below) high = middle; else low = middle;
      } else if (below) low = middle; else high = middle;
    }
    placeAt(below ? high : low);
  };
  focusCheck = requestAnimationFrame(check);
}

function syncMotion() {
  if (motion.matches) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", scheduleMeasurement);
    window.removeEventListener("pageshow", scheduleMeasurement);
    document.removeEventListener("focusin", keepFocusInView);
    window.removeEventListener("keydown", cancelOnScrollKey, true);
    for (const type of userScrollEvents) window.removeEventListener(type, cancelFocusCheck, true);
    cancelFocusCheck();
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const flow of flows) {
      flow.track.style.removeProperty("--flow-extra");
      flow.stage.style.removeProperty("top");
      flow.pin = Number.NaN;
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
    window.addEventListener("keydown", cancelOnScrollKey, true);
    for (const type of userScrollEvents) {
      window.addEventListener(type, cancelFocusCheck, { capture: true, passive: true });
    }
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
