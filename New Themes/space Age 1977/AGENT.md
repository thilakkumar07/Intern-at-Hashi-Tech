# Agent Guide: Space Age 1977

Read this file and `README.md` before editing any HTML, CSS, or JS in this theme package.

## Architecture & File Layout

- `sample.html` is the sole HTML reference file included in the package (so extracting into a project root never overwrites an existing `index.html`).
- `css/space-age-1977.css` is the complete, self-contained design system. Do not add Tailwind, Bootstrap, or CSS-in-JS.
- `js/space-age-1977.js` is optional progressive enhancement for:
  - Light/dark mode persistence (`[data-sk-mode-toggle]`) via `localStorage` (`sk-mode-space-age-1977`)
  - Responsive mobile drawer (`.nav-hamburger` + `.nav-links`) with Escape, outside-click, and desktop resize cleanup
  - Accessible keyboard tabs (`.tabs` / `.lib-tabs`)
  - Animated stat counters (`.stat-value[data-count]`)
  - Interactive Voyager trajectory waypoints (`.waypoint-btn[data-planet]` -> `[data-trajectory-readout]`)
  - Sample contact form validation & toast feedback (`.contact-card`)
- `assets/favicon.svg` and `assets/brand-mark.svg` are standalone vector brand assets.

## Rules & Constraints

1. **Preserve SkinKit contract class names.** Keep `.nav`, `.hero`, `.btn`, `.card`, `.card-grid`, `.split`, `.tabs`, `.timeline`, `.testimonial`, `.listing`, `.contact-card`, `.field`, `.input`, `.select`, `.alert`, `.badge`, `.stats`, `.pricing-grid`, `.steps-grid`, `.faq`, `.marquee`, and `.footer` intact so pages remain portable across SkinKit themes.
2. **Never require body theme markers.** Do not require `data-sk-theme` or special classes on `<body>`. Use `data-sk-mode="dark"` or `data-sk-mode="light"` on `<html>` only when selecting the initial palette.
3. **Keep the 1977 visual identity cohesive:**
   - Palette tokens: `--sa-mustard` (`#e6a235`), `--sa-terracotta` (`#c14421`), `--sa-chocolate` (`#3d180b`), `--sa-espresso` (`#140b07`), `--sa-cream` (`#f6ead4`).
   - Typography: `--font-display` (`Fredoka` / `Rubik`), `--font-heavy` (`Rubik`), `--font-sans` (`Plus Jakarta Sans`), `--font-mono` (`Space Mono`).
   - Period motifs: `.band-terracotta` color blocks, `.display-offset` mustard-over-chocolate layered headlines, `.arch-frame--tall` / `.arch-frame--corner` photo masks, and `.art-orbit` orbiting circles.
4. **Static hosting first.** Do not introduce npm build scripts, bundlers, or framework dependencies.
5. **Accessibility & reduced motion.** Maintain visible `:focus-visible` outlines, ARIA tab/menu attributes, high contrast in both light and dark modes (including SVG `.wp-label` / `.orbit-ring` classes), and `@media (prefers-reduced-motion: reduce)` fallbacks.
6. **Keep documentation synced.** Update `manifest.json`, `README.md`, and `sample.html` whenever adding or renaming files or tokens.
