# Miniature World

A playful 3D-inspired skin with miniature landscapes, isometric cityscapes, tiny buildings, and cheerful colors.

## Install directly into your site

1. Unzip this package at your website's root. Its `css/`, `js/`, and `assets/` folders merge with the folders already there.
2. Copy the body content from `sample.html` into your page, or use the sample as a base.
3. In the page head, load `<link rel="stylesheet" href="/css/miniature-world.css">`.
4. Before `</body>`, load `<script src="/js/miniature-world.js" defer></script>`.
5. Keep the shared component classes as you add your own sections, content, and behavior. No theme marker on `<body>` is required.

## Modes

This theme starts in light mode and includes both light and dark palettes. The sample switch stores your choice in local storage. To set the initial mode yourself, put `data-sk-mode="light"` or `data-sk-mode="dark"` on the `<html>` element. Remove the sample toggle and its script if you do not need a switch.

## Shared component classes

Use `.nav .brand .brand-mark .nav-links .nav-actions` for navigation; `.hero .hero-title .hero-sub .hero-cta .hero-badge` for the opening section; `.btn .btn-primary .btn-ghost .btn-sm` for actions; `.card .card-media .card-body .card-eyebrow .card-title .card-desc .card-actions` for cards; `.testimonial .ts-text .ts-author` for a quote; `.field .field-label .input .select` for controls; `.listing .listing-row .listing-title .listing-sub` for compact rows; and `.footer .footer-links` for closing navigation. The meanings stay the same across SkinKit themes.

The package includes `AGENT.md` with implementation guidance.
