// Pointer-driven micro-interactions: the lit dot field, card spotlights,
// the portrait tilt and magnetic CTAs. They only run with a fine pointer and
// without a reduced-motion preference, and they reset when either changes.
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const MAGNET_PULL = 0.22;
const MAGNET_MAX = 8;

let enabled = false;
let frame = 0;
let pointer: PointerEvent | null = null;
let field: HTMLElement | null = null;
let card: HTMLElement | null = null;
let magnet: HTMLElement | null = null;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

function setField(next: HTMLElement | null) {
  if (field === next) return;
  if (field) {
    delete field.dataset.lit;
    field.querySelectorAll<HTMLElement>("[data-tilt]").forEach((element) => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    });
  }
  field = next;
  if (field) field.dataset.lit = "";
}

function setCard(next: HTMLElement | null) {
  if (card === next) return;
  if (card) delete card.dataset.spot;
  card = next;
  if (card) card.dataset.spot = "";
}

function setMagnet(next: HTMLElement | null) {
  if (magnet === next) return;
  magnet?.style.removeProperty("--mag-x");
  magnet?.style.removeProperty("--mag-y");
  magnet = next;
}

function apply() {
  frame = 0;
  const event = pointer;
  if (!event) return;
  const target = event.target instanceof Element ? event.target : null;

  setField(target?.closest<HTMLElement>("[data-signal-field]") ?? null);
  if (field) {
    const box = field.getBoundingClientRect();
    field.style.setProperty("--mx", `${event.clientX - box.left}px`);
    field.style.setProperty("--my", `${event.clientY - box.top}px`);
    field.querySelectorAll<HTMLElement>("[data-tilt]").forEach((element) => {
      const tilt = element.getBoundingClientRect();
      const x = (event.clientX - (tilt.left + tilt.width / 2)) / (box.width / 2);
      const y = (event.clientY - (tilt.top + tilt.height / 2)) / (box.height / 2);
      element.style.setProperty("--tilt-x", clamp(x, 1).toFixed(3));
      element.style.setProperty("--tilt-y", clamp(y, 1).toFixed(3));
    });
  }

  setCard(target?.closest<HTMLElement>(".card") ?? null);
  if (card) {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  }

  setMagnet(target?.closest<HTMLElement>("[data-magnetic]") ?? null);
  if (magnet) {
    const box = magnet.getBoundingClientRect();
    const x = clamp((event.clientX - (box.left + box.width / 2)) * MAGNET_PULL, MAGNET_MAX);
    const y = clamp((event.clientY - (box.top + box.height / 2)) * MAGNET_PULL, MAGNET_MAX);
    magnet.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
    magnet.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
  }
}

function onPointerMove(event: PointerEvent) {
  if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
  pointer = event;
  if (!frame) frame = requestAnimationFrame(apply);
}

function reset() {
  cancelAnimationFrame(frame);
  frame = 0;
  pointer = null;
  setField(null);
  setCard(null);
  setMagnet(null);
}

function sync() {
  const shouldRun = finePointer.matches && !reducedMotion.matches;
  if (shouldRun === enabled) return;
  enabled = shouldRun;
  if (enabled) {
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
  } else {
    document.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    reset();
  }
}

finePointer.addEventListener("change", sync);
reducedMotion.addEventListener("change", sync);
sync();

export {};
