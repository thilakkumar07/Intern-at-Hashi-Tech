# Agent guide: Paperfolk

- Read this file and README.md before editing.
- Install this theme at the website root and keep its stylesheet at /css/paperfolk.css and script at /js/paperfolk.js.
- Do not require a data-theme or data-sk-theme marker on body. The selected stylesheet is the theme.
- Preserve the shared component classes described in README.md so this page can switch themes without changing its HTML.
- Keep content semantic and accessible; maintain keyboard focus, responsive layouts, and reduced-motion support.
- Light and dark modes use data-sk-mode on the html element. Do not rename shared classes to implement a mode.
- The page is static HTML. Do not add a build system or framework requirement.
