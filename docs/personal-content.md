# Editing personal content

Use verified facts from Steven’s CV or from the relevant project. The homepage, Experience and Résumé derive their shared details from these files.

| File                         | Edit here                                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `src/config/site.ts`         | Name, focus, profile, languages, public contact links and navigation                                                        |
| `src/data/experience.ts`     | Employers, roles, periods, responsibilities, distinctions and approximate CV outcomes. Keep positions in newest-first order |
| `src/data/education.ts`      | Institutions, coursework, degrees, start date, and expected or completed dates                                              |
| `src/data/certifications.ts` | Completed learning credentials and providers                                                                                |
| `src/data/capabilities.ts`   | Skills with evidence, practice context and a flag for compact résumé selection                                              |

Set `projectIds` to existing MDX entry IDs to link published case studies as evidence. Use the context field to distinguish projects, coursework, learning and planned work. Work and Résumé derive their selected projects from the collection's featured flags and priorities.

The timeline, education, credentials and capabilities components live in `src/components/profile/`. The résumé uses their compact presentation where supported and adds print rules in `src/styles/resume.css`.

## Final résumé PDF

When the final PDF is ready, review its visible content and document metadata for private information. Place the verified file at `public/steven-kemendics-resume.pdf` and add a download link to `/steven-kemendics-resume.pdf` in `src/pages/resume.astro`. Update the browser test to verify the link and response. Keep the HTML résumé available for browsing and printing.
