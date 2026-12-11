const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const showAll = () => revealElements.forEach((element) => element.classList.add("is-visible"));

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
  motionPreference.addEventListener("change", (event) => {
    if (event.matches) {
      showAll();
      observer.disconnect();
    }
  });
}

export {};
