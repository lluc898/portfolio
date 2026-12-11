type SequenceState = "idle" | "playing" | "done";

const sequences = [...document.querySelectorAll<HTMLElement>("[data-sequence]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function stepsFor(element: HTMLElement) {
  return [...element.querySelectorAll<HTMLElement>("[data-step]")];
}

function setState(element: HTMLElement, state: SequenceState) {
  element.dataset.state = state;
}

function markDone(element: HTMLElement) {
  stepsFor(element).forEach((step) => step.classList.add("is-on"));
  setState(element, "done");
  document.querySelectorAll<HTMLButtonElement>(`[data-sequence-replay][aria-controls="${element.id}"]`).forEach((button) => {
    button.hidden = true;
    button.setAttribute("aria-disabled", "false");
  });
}

function play(element: HTMLElement) {
  const steps = stepsFor(element);
  if (reducedMotion.matches || steps.length === 0) {
    markDone(element);
    return;
  }

  const replay = document.querySelectorAll<HTMLButtonElement>(`[data-sequence-replay][aria-controls="${element.id}"]`);
  replay.forEach((button) => {
    button.hidden = false;
    button.setAttribute("aria-disabled", "true");
  });
  steps.forEach((step) => step.classList.remove("is-on"));
  setState(element, "playing");

  const stepMs = Number.parseFloat(getComputedStyle(element).getPropertyValue("--step")) || 420;
  steps.forEach((step, index) => {
    window.setTimeout(() => {
      if (document.hidden || reducedMotion.matches) {
        markDone(element);
        return;
      }
      step.classList.add("is-on");
      if (index === steps.length - 1) {
        setState(element, "done");
        replay.forEach((button) => button.setAttribute("aria-disabled", "false"));
      }
    }, index * stepMs);
  });
}

sequences.forEach((element) => {
  if (!element.id) return;
  if (reducedMotion.matches) {
    markDone(element);
    return;
  }

  const trigger = element.dataset.sequenceTrigger ?? "view";
  if (trigger === "load") {
    play(element);
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      play(element);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(element);
  }

  document.querySelectorAll<HTMLButtonElement>(`[data-sequence-replay][aria-controls="${element.id}"]`).forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") !== "true") play(element);
    });
  });
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) sequences.filter((element) => element.dataset.state === "playing").forEach(markDone);
});

reducedMotion.addEventListener("change", (event) => {
  if (event.matches) sequences.forEach(markDone);
});

export {};
