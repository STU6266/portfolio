# Deployment

The [production portfolio](https://portfolio-2a6d.onrender.com/) is a Render Static Site built from [STU6266/portfolio](https://github.com/STU6266/portfolio).

## Render setup

Use these settings to build and publish the site from the repository root. See [Render Static Sites](https://render.com/docs/static-sites) and [Render's Node.js version settings](https://render.com/docs/node-version).

| Render setting    | Value                                                             |
| ----------------- | ----------------------------------------------------------------- |
| Service type      | Static Site                                                       |
| Branch            | `main`                                                            |
| Root directory    | Repository root                                                   |
| Build command     | `npm ci && npm run build`                                         |
| Publish directory | `dist`                                                            |
| `NODE_VERSION`    | `26.x`, matching the major version in `package.json` and `.nvmrc` |
| `SITE_URL`        | `https://portfolio-2a6d.onrender.com`                             |

Render serves the generated files directly. `NODE_VERSION` selects the Node.js version for the build. `SITE_URL` must be a plain HTTPS origin. Astro uses it for canonical and social URLs, the sitemap and the sitemap reference in `robots.txt`. Leave `SITE_URL` unset for ordinary local builds and previews.

Set the custom frame, MIME type, referrer and permissions headers under **Headers** in Render, with `/*` as the path. See the [security documentation](security.md) for the values and the HSTS header observed on the production hostname.

## Verify a release

- Check the homepage, [Site Engineering](https://portfolio-2a6d.onrender.com/site-engineering/) and a case study. Confirm the canonical and social URLs use the production origin and the [social card image](https://portfolio-2a6d.onrender.com/social-card.png) loads.
- Check that HTTP redirects to HTTPS, a missing path returns 404, and [robots.txt](https://portfolio-2a6d.onrender.com/robots.txt) points to the [sitemap index](https://portfolio-2a6d.onrender.com/sitemap-index.xml).
- Check the production security headers and the CSP meta element as described in [Security](security.md).
- Check the GitHub Actions CI result. Lighthouse CI runs against the local production build. See [Testing](testing.md) for the command and transfer budget.

## Legacy redirects

The [old Render website](https://steven-portfolio-fuw2.onrender.com/) serves permanent HTTP 301 redirects from its public portfolio pages to the fixed production origin. For example, `/projects` redirects to `/work`, and the old job detail pages to `/experience`. The retired PrintTune URL on the static site forwards visitors to the Work index. Obsolete demo and project pages without a corresponding page redirect to the homepage.

The old host still serves its legal disclosure at `/impressum` and its uptime check at `/health`. The legacy Express app owns the redirect mappings. See the [complete route map](https://github.com/STU6266/portfolio-pro#legacy-routes).
