const languageLink = document.querySelector<HTMLAnchorElement>("[data-language-link]");
const menuToggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const mobileMenu = document.querySelector<HTMLElement>("[data-mobile-menu]");
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>(".redesign-nav__link")];
const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
const desktopQuery = window.matchMedia("(min-width: 64rem)");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateLanguageLink() {
  if (!languageLink) return;
  languageLink.href = `${languageLink.dataset.languagePath ?? "/"}${window.location.hash}`;
}

function closeMobileMenu(returnFocus = false) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  if (returnFocus) menuToggle.focus();
}

updateLanguageLink();
window.addEventListener("hashchange", updateLanguageLink);

menuToggle?.addEventListener("click", () => {
  if (!mobileMenu) return;
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => closeMobileMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    closeMobileMenu(true);
  }
});

desktopQuery.addEventListener("change", (event) => {
  if (event.matches) closeMobileMenu();
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const active = entries.find((entry) => entry.isIntersecting)?.target as HTMLElement | undefined;
    if (!active) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${active.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

if (CSS.supports("animation-timeline: scroll()")) {
  document.documentElement.classList.add("supports-scroll-timeline");
}

const hero = document.querySelector<HTMLElement>("#inicio");
if (hero && !motionQuery.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let frame = 0;
  hero.addEventListener("pointermove", (event) => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
      hero.style.setProperty("--my", `${event.clientY - bounds.top}px`);
      frame = 0;
    });
  });
}

export {};
