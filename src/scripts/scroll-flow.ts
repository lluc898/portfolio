// A stage includes the flows and the surrounding content that scrolls with them.
const tracks = [...document.querySelectorAll<HTMLElement>("[data-scroll-track]")].map((track) => {
  const stage = track.firstElementChild as HTMLElement;
  return {
    track,
    stage,
    flows: [...stage.querySelectorAll<HTMLOListElement>("[data-scroll-flow]")].map((list) => ({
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
    })),
    extra: 0,
    pin: Number.NaN,
  };
});

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const touchInput = window.matchMedia("(pointer: coarse)");
const header = document.querySelector<HTMLElement>(".site-header");
const scrollDistanceMultiplier = 3.6;
const mobileToolbarAllowance = 120;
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

  for (const scene of tracks) {
    const stage = scene.stage.getBoundingClientRect();
    const lists = scene.flows.map((flow) => {
      const { top, height } = flow.list.getBoundingClientRect();
      const bounds = flow.steps.map(({ element }) => element.getBoundingClientRect());
      const last = bounds.length - 1;
      const horizontal = last > 0 && bounds[0].top === bounds[last].top;
      flow.height = height;
      flow.starts = bounds.map((rect, index) => horizontal
        ? index * height / bounds.length
        : rect.top - top + Math.min(14, rect.height / 2));
      const tallestStep = horizontal ? height : Math.max(...flow.starts.map((start, index) =>
        (flow.starts[index + 1] ?? height) - start));
      const firstMarker = flow.steps[0].element.querySelector(".flow-node")!.getBoundingClientRect();
      return {
        flow,
        first: top - stage.top + flow.starts[0],
        last: top - stage.top + height,
        minLine: headerHeight + tallestStep + stageGap,
        maxLine: viewport - Math.max(stageGap, firstMarker.bottom - top - flow.starts[0] + 4),
      };
    });

    // The lists share a reading line so their scroll ranges follow the same order as the content.
    const readingLine = Math.min(
      lists[0].first + headerHeight,
      ...lists.map(({ maxLine }) => maxLine),
      Math.max(headerHeight + visibleHeight / 2, ...lists.map(({ minLine }) => minLine)),
    );

    let extra = 0;
    for (const [index, { flow, first, last, minLine, maxLine }] of lists.entries()) {
      const start = first - readingLine;
      const end = last - readingLine;
      const span = flow.height - flow.starts[0];
      flow.distance = Math.ceil(span * scrollDistanceMultiplier);
      // Reuse free space before and after the list, up to the neighbouring range or stage edge.
      const previous = lists[index - 1];
      const next = lists[index + 1];
      const roomBefore = previous ? (first - previous.last) / 2 : start + headerHeight;
      const roomAfter = next ? (next.first - last) / 2 : stage.height - viewport - end;
      const extraDistance = flow.distance - span;
      const earlier = Math.max(0, Math.min(maxLine - readingLine, roomBefore, extraDistance));
      const later = Math.max(0, Math.min(readingLine - minLine, roomAfter, extraDistance - earlier));
      flow.start = start - earlier + extra;
      flow.extra = extraDistance - earlier - later;
      extra += flow.extra;
    }
    scene.extra = extra;
  }

  for (const { track, extra } of tracks) {
    track.style.setProperty("--flow-extra", `${extra}px`);
  }
  needsMeasurement = false;
}

function update() {
  frame = 0;
  if (needsMeasurement) measure();
  const tops = tracks.map(({ track }) => track.getBoundingClientRect().top);

  tracks.forEach((scene, trackIndex) => {
    const top = tops[trackIndex];
    let offset = 0;
    for (const { steps, starts, height, start, distance, extra } of scene.flows) {
      const traveled = -top - start;
      offset += extra * Math.min(1, Math.max(0, traveled / distance));
      const point = traveled >= distance ? height : starts[0] + (height - starts[0]) * traveled / distance;
      steps.forEach((step, index) => {
        const start = starts[index];
        const end = starts[index + 1] ?? height;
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
    }
    // Move the entire section at the flow's pace. Its following content covers the reserve.
    const pin = top + offset;
    if (pin !== scene.pin) {
      scene.pin = pin;
      scene.stage.style.top = `${pin}px`;
    }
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
  const scene = tracks.find(({ stage }) => stage.contains(target));
  if (!scene?.extra) return;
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
    for (const scene of tracks) {
      scene.track.style.removeProperty("--flow-extra");
      scene.stage.style.removeProperty("top");
      scene.pin = Number.NaN;
      for (const { steps } of scene.flows) {
        for (const step of steps) {
          step.progress = Number.NaN;
          delete step.element.dataset.phase;
          step.element.removeAttribute("aria-current");
          step.element.style.removeProperty("--progress");
        }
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
    for (const { stage } of tracks) resizeObserver?.observe(stage);
    scheduleMeasurement();
  }
}

const resizeObserver = tracks.length && "ResizeObserver" in window
  ? new ResizeObserver(scheduleMeasurement)
  : undefined;

if (tracks.length) {
  syncMotion();
  motion.addEventListener("change", syncMotion);
}

export {};
