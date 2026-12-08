# Testing

Install Chromium, Firefox and WebKit with `npm exec -- playwright install chromium firefox webkit`. On Linux CI, `--with-deps` installs the browser libraries. Run `npm run validate` for Prettier, ESLint, Astro and TypeScript diagnostics, Vitest, a production build and the Playwright suites.

Vitest checks publishing, ordering, unchanged source data, current-focus lookup and URL generation. Playwright launches Astro's production preview on port 4321. A loopback HTTPS proxy on port 4323 uses a temporary OpenSSL certificate for the WebKit smoke tests, so WebKit can load resources with the production CSP active. Run `npm run build` first when running a browser command on its own.

- **Chromium** runs the full behavioral and axe suites. The tests discover case studies from the production Work page and cover navigation, keyboard behavior, internal links, metadata, visuals loading under CSP and overflow from 320 to 1920 CSS pixels.
- **Chromium, Firefox and WebKit** run focused smoke tests on navigation, focus, mobile layouts, images and print styles. Chromium also generates and checks a one-page A4 PDF. Playwright WebKit is an engine check. Real Safari, device input and printer output still need manual review.
- **Axe** checks common WCAG 2.0, 2.1 and applicable 2.2 A/AA rules on every built page and the open mobile menu. Manually check screen-reader announcements, keyboard order, focus, target sizes, zoom and reflow on the intended browsers. Automated checks cover only rules that can be evaluated programmatically.

## Visual regression

Run `npm run test:visual` after building. Five viewport snapshots use the Playwright Chromium version in the lockfile, a light color scheme, reduced motion and local fonts. Baselines live in `tests/visual/baselines/` and were created on Linux. Use a matching Linux browser environment for reliable comparisons. Investigate image diffs before changing the baselines.

For an intended design change, run `npm run test:visual -- --update-snapshots=changed` after rebuilding. Review the changed PNGs and include them alongside the design change. A normal test run compares against the existing baselines.

## Lighthouse CI

Run `npm exec --yes --package=@lhci/cli@0.16.1 -- lhci autorun --config=./lighthouserc.json` after building. The config starts a local production preview on port 4322, checks the homepage and unrealDice, and writes reports to the ignored `.lighthouseci/` directory. Category scores are warnings. The 150 KB transfer budget leaves headroom over the measured release baseline. Investigate sustained regressions and compare runs with the same browser and throttling settings.
