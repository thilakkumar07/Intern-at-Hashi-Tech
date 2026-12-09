# Space Age 1977

**Retro-futuristic optimism** — Rounded geometric typography, vintage space graphics, orbiting circles, and warm period-inspired layouts built on the SkinKit Universal Component Contract 1.0.

- **Palette:** Mustard (`#e6a235`) · Terracotta (`#c14421`) · Chocolate brown (`#140b07` / `#3d180b`) · Warm Cream (`#f6ead4` in light mode)
- **Best for:** Personal sites, creative agencies, lifestyle products

## Package structure

Every SkinKit theme package ships `sample.html` as its self-contained reference page so unpacking into your site root never overwrites your existing `index.html`:

```text
space Age 1977/
  sample.html                 # Complete Space Age 1977 showcase & component reference
  css/
    space-age-1977.css        # Self-contained design system & responsive component styles
  js/
    space-age-1977.js         # Mode toggle, mobile nav, tabs, counters & trajectory waypoints
  assets/
    favicon.svg               # Vector favicon
    brand-mark.svg            # Vector spacecraft brand mark
  manifest.json               # SkinKit package manifest
  README.md                   # Quickstart notes
  AGENT.md                    # LLM / AI pairing instructions
```

## Quickstart

1. Extract `css/`, `js/`, `assets/`, and `sample.html` into the root of your website.
2. In your own `index.html` `<head>`, load the stylesheet:
   ```html
   <link rel="stylesheet" href="css/space-age-1977.css">
   <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
   ```
3. Before `</body>`, load the optional companion script:
   ```html
   <script src="js/space-age-1977.js" defer></script>
   ```
4. Copy any section or component directly from `sample.html`. No build step, bundler, or framework is required.

## Light & dark appearance

- **Dark mode (default):** Deep cosmic chocolate void (`#0a0604` / `#140b07`) with mustard and terracotta highlights.
- **Light mode:** Warm 1977 archival cream paper (`#f6ead4`) with chocolate ink (`#291208`) and terracotta accents.

Set an initial mode on `<html>` with `data-sk-mode="dark"` or `data-sk-mode="light"`. Any button with `data-sk-mode-toggle` automatically toggles modes and persists the visitor's choice in `localStorage` under `sk-mode-space-age-1977`.

## Shared SkinKit contract classes

- **Navigation:** `.nav`, `.nav-inner`, `.brand`, `.brand-mark`, `.nav-links`, `.nav-actions`, `.nav-hamburger`
- **Hero:** `.hero`, `.hero-copy`, `.hero-badge`, `.hero-title`, `.hero-sub`, `.hero-cta`, `.hero-art`, `.art-orbit`
- **Buttons & links:** `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-mustard`, `.btn-sm`, `.btn-lg`, `.arrow-link`, `.text-link`
- **Period bands & frames:** `.band-terracotta`, `.display-offset`, `.arch-gallery`, `.arch-frame`
- **Cards & splits:** `.card-grid`, `.card`, `.card-media`, `.card-body`, `.card-eyebrow`, `.card-title`, `.card-desc`, `.card-actions`, `.split`, `.split.flip`
- **Interactive & editorial:** `.tabs`, `.tab-list`, `.tab`, `.tab-panels`, `.tab-panel`, `.trajectory-board`, `.timeline`, `.faq`, `.marquee`, `.stats-grid`, `.pricing-grid`, `.steps-grid`, `.logos`
- **Forms & feedback:** `.contact-card`, `.field`, `.field-label`, `.input`, `.select`, `.form-note`, `.alert`, `.badge`, `.testimonial`, `.listing`
- **Footer:** `.footer`, `.site-footer`, `.sk-foot-grid`, `.sk-foot-cols`, `.sk-foot-base`

Read `AGENT.md` before pairing with an AI coding assistant on this project.
