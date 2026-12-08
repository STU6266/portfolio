# Security

The production build consists of static pages and assets. It has no application endpoints, form submissions, user-generated content, database, authentication, cookies, analytics or deployment secrets. Contact opens the visitor's email application.

Astro emits a production CSP meta element with SHA-256 hashes for bundled JavaScript and CSS. Default, base, font, connect and form sources are limited to the site origin. Objects are disabled, images allow the origin and data URLs, and the policy attempts to upgrade insecure requests. The browser suite verifies that the bundled menu, local fonts and case-study images load with the production policy active. Use production preview to test CSP behavior.

A meta CSP cannot enforce frame restrictions. The planned Vercel deployment declares `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and a Permissions Policy that denies camera, microphone and geolocation. HSTS is one day (`max-age=86400`), without subdomain coverage or preload. Verify the served headers on the hosting URL once it exists.

Treat MDX as trusted source code. Review imports and links in pull requests. Dependabot checks npm and GitHub Actions weekly, and CI runs with read-only repository access.

For release review, inspect public files and screenshots for credentials, private contact details and embedded metadata. Keep draft résumés and review exports outside `public/` and the repository. The deployment checklist covers host headers and public content approval.
