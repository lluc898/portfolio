const sequences = [...document.querySelectorAll<HTMLElement>("[data-sequence][id]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const sequence of sequences) {
  const steps = [...sequence.querySelectorAll<HTMLElement>("[data-step]")];
  const replay = document.querySelector<HTMLButtonElement>(`[data-sequence-replay][aria-controls="${sequence.id}"]`);
  let timer: number | undefined;

  function finish() {
    window.clearTimeout(timer);
    steps.forEach((step) => step.classList.add("is-on"));
    sequence.dataset.state = "done";
    replay?.setAttribute("aria-disabled", "false");
  }

  function play() {
    if (reducedMotion.matches || document.hidden || steps.length === 0) {
      finish();
      return;
    }

    const stepDuration = getComputedStyle(sequence).getPropertyValue("--step").trim();
    const stepMs = Number.parseFloat(stepDuration) * (stepDuration.endsWith("s") && !stepDuration.endsWith("ms") ? 1000 : 1) || 420;
    sequence.dataset.state = "playing";
    replay?.setAttribute("aria-disabled", "true");
    steps.forEach((step) => step.classList.remove("is-on"));

    function showStep(index: number) {
      steps[index].classList.add("is-on");
      if (index + 1 === steps.length) {
        finish();
      } else {
        timer = window.setTimeout(() => showStep(index + 1), stepMs);
      }
    }

    timer = window.setTimeout(() => showStep(0), 0);
  }

  function updateMotion() {
    if (replay) replay.hidden = reducedMotion.matches;
    if (reducedMotion.matches) finish();
  }

  sequence.dataset.state = "idle";
  updateMotion();

  if (sequence.dataset.sequenceTrigger === "load") {
    play();
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      if (sequence.dataset.state === "idle") play();
    }, { threshold: 0.35 });
    observer.observe(steps[0] ?? sequence);
  } else {
    finish();
  }

  replay?.addEventListener("click", () => {
    if (sequence.dataset.state !== "playing") play();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && sequence.dataset.state === "playing") finish();
  });

  reducedMotion.addEventListener("change", updateMotion);
}

export {};
