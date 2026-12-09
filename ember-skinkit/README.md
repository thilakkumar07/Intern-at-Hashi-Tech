# Ember

A self-contained, responsive SkinKit theme. The theme stylesheet supplies the visual system; the shared HTML classes remain ready for your own content and updates.

## Install at your website root

1. Sign in to SkinKit and download this theme ZIP.
2. Extract the ZIP into the root of your website. Merge its css/, js/, and ssets/ folders with the folders already there.
3. Copy the page structure from sample.html into your page, or use it as your starting point.
4. In the document <head>, load <link rel="stylesheet" href="/css/ember.css">.
5. Before </body>, load <script src="/js/ember.js" defer></script>.
6. Add your content with the shared classes below. The stylesheet you load selects the look; no theme attribute on <body> is required.

The files work as ordinary HTML, CSS, JavaScript, and assets. No build step, package manager, or framework is required. If your website uses a subdirectory, adjust the leading-slash paths to match that deployment.

## Light and dark appearance

This theme includes a light and a dark palette. The preview switch remembers the selected mode in local storage. To set an initial mode, add data-sk-mode="light" or data-sk-mode="dark" to the <html> element. Remove the switch button and mode script if you prefer a fixed look.

## Shared component classes

- Navigation: .nav, .brand, .brand-mark, .nav-links, .nav-actions
- Hero: .hero, .hero-inner, .hero-badge, .hero-title, .hero-sub, .hero-cta
- Buttons: .btn, .btn-primary, .btn-ghost, .btn-sm, .btn-lg
- Cards: .card, .card-media, .card-body, .card-eyebrow, .card-title, .card-desc, .card-actions
- Testimonial: .testimonial, .ts-quote, .ts-body, .ts-text, .ts-author
- Fields: .field, .field-label, .input, .select
- Listings: .listing, .listing-row, .listing-thumb, .listing-body, .listing-title, .listing-sub
- Footer: .footer, .footer-grid, .footer-brand, .footer-col, .footer-bottom

Keep these class names when you swap to another SkinKit theme. Read AGENT.md before asking a coding agent to modify the site.
