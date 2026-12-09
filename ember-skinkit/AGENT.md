# Agent guide: ember

- Read this file and README.md before editing.
- The package is installed at the website root. Its files live in css/, js/, and ssets/; merge those folders with the site's existing folders.
- Load /css/ember.css and optionally /js/ember.js. Do not require data-sk-theme or any other theme marker on the body.
- Preserve SkinKit's shared component class names so the page can switch to another theme without markup changes.
- Keep semantic HTML, responsive behavior, visible focus, keyboard access, and reduced-motion support.
- Use data-sk-mode on the html element only when selecting a light or dark starting mode.
- Keep the page static and directly hostable. Do not add build tools or frameworks.
- Update manifest.json, README.md, and the sample if package paths or behavior change.
