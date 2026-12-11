const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateThemeLabel(isDark: boolean) {
  const label = isDark ? toggle?.dataset.lightLabel : toggle?.dataset.darkLabel;
  if (label) toggle?.setAttribute("aria-label", label);
}

function applyTheme(isDark: boolean) {
  root.classList.toggle("dark", isDark);
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Theme changes still work when storage is unavailable.
  }
  themeColor?.setAttribute("content", isDark ? "#0f0f0d" : "#f6f4ef");
  updateThemeLabel(isDark);
}

updateThemeLabel(root.classList.contains("dark"));

toggle?.addEventListener("click", () => {
  const nextIsDark = !root.classList.contains("dark");
  if (reducedMotion.matches || typeof document.startViewTransition !== "function") {
    applyTheme(nextIsDark);
    return;
  }
  if (root.classList.contains("theme-transition")) return;

  const rect = toggle.getBoundingClientRect();
  root.style.setProperty("--theme-x", `${rect.left + rect.width / 2}px`);
  root.style.setProperty("--theme-y", `${rect.top + rect.height / 2}px`);
  root.classList.add("theme-transition");
  const transition = document.startViewTransition(() => applyTheme(nextIsDark));
  const endTransition = () => root.classList.remove("theme-transition");
  void transition.finished.then(endTransition, endTransition);
});

const preference = window.matchMedia("(prefers-color-scheme: dark)");
preference.addEventListener("change", (event) => {
  try {
    if (!localStorage.getItem("theme")) applyTheme(event.matches);
  } catch {
    applyTheme(event.matches);
  }
});

export {};
