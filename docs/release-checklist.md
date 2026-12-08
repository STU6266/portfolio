# Release checklist

- [ ] Approve the public experience, education, contact information and case-study content. Verify permission for project screenshots and decide whether the publication needs privacy, ownership or other disclosures.
- [ ] Add the final approved résumé PDF only after reviewing its content and metadata. The printable HTML résumé can stand on its own. See [Editing personal content](personal-content.md).
- [x] Verify the public GitHub repository [STU6266/portfolio](https://github.com/STU6266/portfolio).
- [ ] Confirm the public website origin. Set `SITE_URL` to the verified HTTPS origin for the production build. Leave it unset for local builds and previews.
- [ ] Run `npm ci`, `npm run validate` and the Lighthouse checks. Review the snapshots and print the HTML résumé in the intended browser.
- [ ] When publication is authorized, connect Vercel to the repository, use Node 26 and validate the served 404, sitemap, robots response, canonicals, social cards, HTTPS and response headers on the final origin.
- [ ] Check the live site on a phone and in Safari or Firefox. Review keyboard navigation, zoom and reflow, screen-reader announcements, email handoff and external project links.
