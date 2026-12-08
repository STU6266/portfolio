# Testing

Install Chromium with `npm exec -- playwright install chromium`. On Linux CI, `--with-deps` installs the browser's system libraries too. Run `npm run validate` for Prettier, ESLint, Astro and TypeScript diagnostics, Vitest, a production build and the Playwright suites.

Vitest checks draft exclusion, featured filtering, priority and tie ordering, unchanged source data, current-focus lookup and URL generation. Playwright launches Astro's production preview on port 4321. Run `npm run build` before using `npm run test:browser` by itself.

The browser checks discover case-study routes from the Work listing in the production preview. They check each page for internal links, keyboard navigation where applicable and overflow at 360, 390, 768, 1024 and 1440 pixels. Specific tests check the current focus, architecture flow and optimized screenshot assets under the production CSP. Link checks verify the rendered project URLs locally so third-party uptime does not determine CI results. Confirm external demos manually when adding or changing them.

Axe evaluates common WCAG 2.0 and 2.1 A/AA rules and applicable WCAG 2.2 AA rules on every generated page and the open mobile menu. Automated checks cover only rules that can be evaluated programmatically and do not establish conformance. Manually check keyboard order, visible focus, zoom, screen-reader announcements and the operating-system email handoff.

The résumé test switches to print media, verifies that the page chrome is hidden and checks Chromium's generated PDF for one A4 page. Review print preview in your browser and check that all sections are readable. The HTML résumé remains available when there is no verified PDF download.
