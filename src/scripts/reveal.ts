const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const showAll = () => revealElements.forEach((element) => element.classList.add("is-visible"));

const showPassed = () => {
  revealElements.forEach((element) => {
    if (element.getBoundingClientRect().top < 0) element.classList.add("is-visible");
  });
};

if (motionPreference.matches || !("IntersectionObserver" in window)) {
  showAll();
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );

  revealElements.forEach((element) => observer.observe(element));
  window.addEventListener("scroll", showPassed, { passive: true });
  window.addEventListener("hashchange", showAll);
  window.addEventListener("keydown", (event) => {
    if (event.key === "End") showAll();
  });
  window.setTimeout(showAll, 10_000);
  motionPreference.addEventListener("change", (event) => {
    if (event.matches) {
      showAll();
      observer.disconnect();
    }
  });
}

export {};
