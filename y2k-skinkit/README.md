# Y2K - SkinKit theme

A free theme for plain HTML. No build step is needed.

## Use the package

1. Extract the ZIP into a folder and open `sample.html` in a browser.
2. Keep `css/`, `js/`, and `assets/` beside the sample.
3. Replace the sample content with your own while preserving the component classes.
4. For an existing page, load `css/y2k.css` in the document head and `js/y2k.js` before the closing body tag (or with `defer`).

The stylesheet and script URLs are relative to your HTML file. Adjust them if you move files into different folders. The sample's links to the SkinKit catalogue and guide are product navigation, not pages included in this package.

## Appearance and components

Set `data-sk-mode="light"` or `data-sk-mode="dark"` on the `html` element for an initial appearance. The mode button changes it and remembers the choice in this browser when local storage is available.

The kit includes navigation, a hero, cards, a form, and a listing. Preserve the existing HTML classes when changing content. The form is a layout demo: submission updates a local note and sends nothing. Connect it to your own endpoint before using it to collect messages.

## Package files

- `sample.html`
- `README.md`
- `AGENT.md`
- `manifest.json`
- `css/y2k.css`
- `js/y2k.js`
- `assets/favicon.svg`

Guide: https://skinkit.hashi.ccwu.cc/docs/
