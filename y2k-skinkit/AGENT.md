# Editing the Y2K theme

This package is a plain HTML, CSS, and JavaScript theme. It has no framework or build dependency.

- Start with `sample.html`. Theme rules are in `css/y2k.css`; interactions are in `js/y2k.js`.
- Preserve this theme's own layout and content direction. Do not replace it with a generic shared layout.
- Keep the existing component classes, including `.nav`, `.hero`, `.btn`, `.card`, `.contact-card`, `.field`, `.input`, `.select`, `.listing`, and `.footer`. Use classes already present in the sample rather than inventing incompatible component names.
- Preserve the light/dark mode button, mobile navigation, keyboard behavior, and reduced-motion support.
- Keep package asset references relative so the extracted package works without SkinKit's product-site styles or scripts.
- The example form is a local demo. Do not claim it sends messages; a real endpoint is the site owner's choice.
- After a change, inspect desktop and phone layouts in both appearances, test navigation and the form, and check for broken assets and horizontal overflow.

The full SkinKit guide is at https://skinkit.hashi.ccwu.cc/docs/.
