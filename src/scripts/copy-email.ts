const button = document.querySelector<HTMLButtonElement>("[data-copy-email]");
const label = button?.querySelector("[data-copy-label]");
const symbol = button?.querySelector("[data-copy-symbol]");
const status = document.querySelector("#email-copy-status");

if (button && label && symbol && status) {
  const initialLabel = label.textContent;
  let reset: number | undefined;
  button.hidden = false;
  button.addEventListener("click", async () => {
    window.clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail ?? "");
      label.textContent = button.dataset.copied ?? "";
      symbol.textContent = "✓";
      status.classList.add("sr-only");
      status.textContent = button.dataset.success ?? "";
    } catch {
      label.textContent = initialLabel;
      symbol.textContent = "⧉";
      status.classList.remove("sr-only");
      status.textContent = button.dataset.error ?? "";
    }
    reset = window.setTimeout(() => {
      label.textContent = initialLabel;
      symbol.textContent = "⧉";
      status.textContent = "";
      status.classList.add("sr-only");
    }, 2000);
  });
}

export {};
