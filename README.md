# Intern at Hashi Tech — SkinKit Theme Collection

A modular collection of self-contained, zero-build **SkinKit** frontend themes developed and refined during the Frontend Internship at Hashi Tech. Each theme package is plain HTML5, CSS, and vanilla JavaScript designed to swap visual identities cleanly without changing semantic markup.

- **SkinKit Docs:** https://skinkit.hashi.ccwu.cc/docs/


## Package Structure

Each theme directory is self-contained and directly deployable to any static host:

```text
<theme>-skinkit/
├── AGENT.md          # Theme-specific editing & AI agent constraints
├── README.md         # Standalone installation & class reference
├── manifest.json     # Theme metadata (id, name, version, files)
├── sample.html       # Complete static preview page
├── assets/           # SVGs (favicon.svg, optional brand-mark.svg)
├── css/              # Theme stylesheet (<theme>.css)
└── js/               # Optional progressive enhancement (<theme>.js)
```

---

## Quick Start

### 1. Clone & Preview Locally

No `npm install`, bundler, or build step is required.

```bash
git clone https://github.com/thilakkumar07/Intern-at-Hashi-Tech.git
cd Intern-at-Hashi-Tech
```

Serve any theme directory with a static file server (for example, Python's built-in server or VS Code Live Server):

```bash
# Example: preview Paperfolk
cd paperfolk-skinkit
python -m http.server 8080
```

Then open `http://localhost:8080/sample.html` in your browser.

### 2. Use a Theme in Your Site

1. Copy the contents of a chosen `<theme>-skinkit/` folder (`css/`, `js/`, `assets/`) to your website root.
2. Link the theme stylesheet in `<head>` and the optional script before `</body>`:

```html
<!doctype html>
<html lang="en" data-sk-mode="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/css/paperfolk.css">
</head>
<body>
  <!-- Semantic HTML using shared SkinKit component classes -->
  <script src="/js/paperfolk.js" defer></script>
</body>
</html>
```

3. To switch themes, swap `/css/<theme>.css` and `/js/<theme>.js`—no `data-theme` marker on `<body>` is required.

---

## Shared Architecture & Design Rules

All themes in this repository adhere to the same core engineering standards:

- **Zero Build Dependencies:** Pure static HTML5, CSS, and vanilla JavaScript. No frameworks, preprocessors, or bundlers.
- **Portable Component Classes:** Shared semantic class names across themes so HTML remains interchangeable:
  - **Layout & Navigation:** `.nav`, `.brand`, `.brand-mark`, `.nav-links`, `.nav-actions`, `.footer`, `.footer-links`
  - **Sections & Hero:** `.hero`, `.hero-title`, `.hero-sub`, `.hero-cta`, `.hero-badge`
  - **Actions & Forms:** `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-sm`, `.field`, `.field-label`, `.input`, `.select`
  - **Content Blocks:** `.card`, `.card-media`, `.card-body`, `.card-eyebrow`, `.card-title`, `.card-desc`, `.card-actions`, `.testimonial`, `.listing`, `.pricing-grid`, `.plan`, `.faq`
- **Light & Dark Modes:** Controlled via `data-sk-mode="light"` or `data-sk-mode="dark"` on `<html>`, with optional user toggle (`[data-sk-mode-toggle]`) persisted in `localStorage`.
- **Accessibility & Motion:** Valid semantic HTML5, ARIA attributes, visible `:focus-visible` outlines, responsive mobile/tablet navigation, and `@media (prefers-reduced-motion: reduce)` support.

---

## Adding or Updating a Theme

When contributing a new theme package or fixing an existing one:

1. Read the target theme's `AGENT.md` and `README.md` before making changes.
2. Keep all shared SkinKit component classes intact—avoid theme-specific renames on core structural elements.
3. Ensure CSS/JS/asset references work cleanly as static files without a build step.
4. Verify light and dark modes, desktop and mobile breakpoints, keyboard navigation, and `prefers-reduced-motion` behavior.
5. Update the theme's `manifest.json` and the [Theme Catalog](#theme-catalog) table in this file when adding a new package or bumping versions.
