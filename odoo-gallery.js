const screenshotDialog = document.querySelector("#screenshot-dialog");
const screenshotTitle = screenshotDialog.querySelector("h3");
const screenshotImage = screenshotDialog.querySelector("img");
let screenshotTrigger;

for (const preview of document.querySelectorAll(".odoo-gallery-grid button")) {
  preview.addEventListener("click", () => {
    const thumbnail = preview.querySelector("img");
    screenshotTitle.textContent = document.getElementById(preview.getAttribute("aria-labelledby")).textContent;
    screenshotImage.src = thumbnail.currentSrc || thumbnail.src;
    screenshotImage.alt = thumbnail.alt;
    screenshotTrigger = preview;
    screenshotDialog.showModal();
  });
}

screenshotDialog.addEventListener("click", event => {
  if (event.target === screenshotDialog) screenshotDialog.close();
});

screenshotDialog.addEventListener("close", () => {
  screenshotTrigger.focus({ preventScroll: true });
});
