# Release checklist

## Completed

- [x] Verify the public GitHub repository [STU6266/portfolio](https://github.com/STU6266/portfolio).
- [x] Publish the [production site](https://portfolio-2a6d.onrender.com/) on Render Static Site hosting and verify the build uses its HTTPS origin for canonical, social and sitemap URLs. See [Deployment](deployment.md).
- [x] Run `npm ci`, `npm run validate` and Lighthouse CI through the release workflow. The Playwright suite covers the visual baselines and an A4 résumé PDF generated from the HTML page.
- [x] Verify the served 404, robots response, sitemap, canonical URLs, social image, HTTPS redirect and [production security headers](security.md).
- [x] Verify the old portfolio's HTTP 301 redirects and the continued availability of its health check and legal disclosure.
- [x] Update the [GitHub profile README](https://github.com/STU6266/STU6266#readme) with the current portfolio, repository and Site Engineering links.

## Manual review

- [ ] Approve the public experience, education, contact information and case-study content. Verify permission for project screenshots and decide whether the publication needs privacy, ownership or other disclosures.
- [ ] Add the final approved résumé PDF only after reviewing its content and metadata. The printable HTML résumé can stand on its own. See [Editing personal content](personal-content.md).
- [ ] Review the visual snapshots and print the HTML résumé in the intended browser.
- [ ] Check the live site on a phone and in Safari or Firefox. Review keyboard navigation, zoom and reflow, screen-reader announcements, email handoff and external project links.
