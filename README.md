# Ammar Barwary’s website

Open `index.html`. The header buttons switch between Kurdish Badini and Arabic in place. Both languages share the same URLs.

Edit the HTML directly. Kurdish Badini is the visible text, and Arabic translations are stored in `data-ar-*` attributes. The site runs on GitHub Pages without a build step.

Edit `site-layout.js` to update the header, navigation, or footer on all pages. Load it before `language.js` so the language switch can translate the shared layout.
