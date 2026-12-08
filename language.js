const switcher = document.querySelector(".languages");
const buttons = [...switcher.querySelectorAll("[data-language]")];
const defaultLanguage = document.documentElement.lang;
const storageKey = "ammar-site-language";

const translations = [
  ...[...document.querySelectorAll("[data-ar-text]")].map(element => ({
    badini: element.textContent,
    arabic: element.dataset.arText,
    update: value => { element.textContent = value; },
  })),
  ...["alt", "aria-label", "content", "src"].flatMap(attribute =>
    [...document.querySelectorAll(`[data-ar-${attribute}]`)].map(element => ({
      badini: element.getAttribute(attribute),
      arabic: element.getAttribute(`data-ar-${attribute}`),
      update: value => element.setAttribute(attribute, value),
    }))
  ),
];

function setLanguage(language) {
  document.documentElement.lang = language;
  for (const { badini, arabic, update } of translations) {
    update(language === "ar" ? arabic : badini);
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

function restoreLanguage() {
  try {
    const preferred = localStorage.getItem(storageKey);
    setLanguage(preferred === "ar" ? preferred : defaultLanguage);
  } catch {
    // The switch still works when browser storage is unavailable.
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    setLanguage(language);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current page is already translated.
    }
  });
}

restoreLanguage();
window.addEventListener("pageshow", event => {
  if (event.persisted) restoreLanguage();
});
switcher.hidden = false;
