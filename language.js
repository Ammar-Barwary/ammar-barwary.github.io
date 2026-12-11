const switcher = document.querySelector(".languages");
const languageSummary = switcher.querySelector("summary");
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
    const selected = button.dataset.language === language;
    button.setAttribute("aria-pressed", String(selected));
    if (selected) {
      languageSummary.replaceChildren(button.querySelector("img").cloneNode(), button.textContent.trim());
      languageSummary.lang = language;
    }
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
    switcher.open = false;
    languageSummary.focus({ preventScroll: true });
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current page is already translated.
    }
  });
}

document.addEventListener("click", event => {
  if (!switcher.contains(event.target)) switcher.open = false;
});
switcher.addEventListener("focusout", event => {
  if (event.relatedTarget && !switcher.contains(event.relatedTarget)) switcher.open = false;
});
switcher.addEventListener("keydown", event => {
  if (event.key === "Escape" && switcher.open) {
    switcher.open = false;
    languageSummary.focus();
  }
});

restoreLanguage();
window.addEventListener("pageshow", event => {
  if (event.persisted) restoreLanguage();
});
switcher.hidden = false;
