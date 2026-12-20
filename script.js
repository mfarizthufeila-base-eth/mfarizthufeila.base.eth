const name = "mfarizthufeila.base.eth";
const copyButton = document.querySelector("#copy-name");
const copyLabel = document.querySelector("#copy-label");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(name);
    copyLabel.textContent = "Copied";
  } catch {
    copyLabel.textContent = "Copy unavailable";
  }

  window.setTimeout(() => {
    copyLabel.textContent = "Copy name";
  }, 1800);
});
