# Security

The production build consists of static pages and assets. It has no application endpoints, form submissions, user-generated content, database, authentication, cookies, analytics or deployment secrets. Contact opens the visitor's email application.

Astro emits a production CSP meta element with SHA-256 hashes for bundled JavaScript and CSS. Default, base, font, connect and form sources are limited to the site origin. Objects are disabled, images allow the origin and data URLs, and the policy attempts to upgrade insecure requests. The browser suite verifies that the bundled menu, local fonts and case-study images load with the production policy active. Use production preview to test CSP behavior.

## Production response headers

The Render production homepage and Site Engineering page returned these headers on December 8, 2026.

| Header                      | Served value                                    |
| --------------------------- | ----------------------------------------------- |
| `X-Frame-Options`           | `DENY`                                          |
| `X-Content-Type-Options`    | `nosniff`                                       |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`               |
| `Permissions-Policy`        | `camera=(), microphone=(), geolocation=()`      |
| `Strict-Transport-Security` | `max-age=315360000; includeSubdomains; preload` |

The HTTP `X-Frame-Options` header enforces frame restrictions. The CSP is delivered in the HTML meta element.

To recheck the response headers after a release, request the homepage over HTTPS. Inspect the returned HTML separately for the CSP meta element.

```sh
curl -sS -D - -o /dev/null https://portfolio-2a6d.onrender.com/
```

Treat MDX as trusted source code. Review imports and links in pull requests. Dependabot checks npm and GitHub Actions weekly, and CI runs with read-only repository access.

For release review, inspect public files and screenshots for credentials, private contact details and embedded metadata. Keep draft résumés and review exports outside `public/` and the repository. See the [release checklist](release-checklist.md) for public content approval.
