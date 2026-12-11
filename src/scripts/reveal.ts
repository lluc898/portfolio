const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let observer: IntersectionObserver | undefined;
let scrollFrame = 0;

const showAll = () => {
  revealElements.forEach((element) => element.classList.add("is-visible"));
  observer?.disconnect();
  window.removeEventListener("scroll", showPassed);
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
};

const showPassed = () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    let remaining = 0;
    revealElements.forEach((element) => {
      if (element.classList.contains("is-visible")) return;
      if (element.getBoundingClientRect().top < 0) {
        element.classList.add("is-visible");
        observer?.unobserve(element);
      } else {
        remaining += 1;
      }
    });
    if (remaining === 0) window.removeEventListener("scroll", showPassed);
  });
};

if (motionPreference.matches || !("IntersectionObserver" in window)) {
  showAll();
} else {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );
  observer = activeObserver;

  revealElements.forEach((element) => activeObserver.observe(element));
  window.addEventListener("scroll", showPassed, { passive: true });
  window.addEventListener("hashchange", showAll);
  window.addEventListener("keydown", (event) => {
    if (event.key === "End") showAll();
  });
  window.setTimeout(showAll, 10_000);
  motionPreference.addEventListener("change", (event) => {
    if (event.matches) {
      showAll();
    }
  });
}

export {};
