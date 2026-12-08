# Architecture

## Static generation

Astro renders the homepage, work index and personal pages at build time. The case-study route uses `getStaticPaths()` to generate one page per published project. `CaseStudyLayout` presents project metadata, screenshot media when present and the MDX body inside `BaseLayout`. The output is HTML, CSS, a bundled navigation script and local assets.

## Content and presentation

The glob loader reads project MDX files. A Zod discriminated union validates the metadata for architecture, image and gallery entries. For image variants, Astro resolves local assets with intrinsic image metadata. The shared screenshot component generates responsive WebP files during the build. The first case-study screenshot is prioritized because it can appear in the initial viewport. Card previews and subsequent gallery images load lazily.

`src/lib/projects.ts` excludes drafts and orders published work by ascending priority. Entries without an explicit priority follow, and the entry ID breaks ties. The homepage and Work page use the same ordering. The homepage renders featured entries, while the Work page groups them into featured and additional work.

The central site configuration holds profile facts, contact details, navigation and one current-project ID. The focus panel reads the configured entry's summary, stack and optional workflow. If the ID is missing or belongs to a draft, the hero renders without a focus panel. MDX owns project-specific prose and defines diagram values when it uses `ArchitectureFlow`.

## CSS and client behavior

The cascade order is `reset`, `tokens`, `base`, `layout`, `components` and `utilities`. `global.css` establishes that order and imports each stylesheet. Reset normalizes the HTML elements used here. Tokens define color and spacing. Base holds type and focus defaults. Layout defines containers and common arrangements. Navigation, home, projects and shared UI define component styling. Utilities handle skip-link positioning and reduced motion.

The pages and screenshot galleries render in Astro. A responsive menu needs a disclosure button, a media query and click and Escape handlers, which fit in one framework-free script. At mobile widths a scripting media query prevents the expanded fallback from shifting the page before that module runs. With scripting disabled, the links remain visible.

## Personal content

`src/config/site.ts` holds the name, profile, languages, navigation and public contact links. `src/data` holds the CV-backed experience, education, learning credentials and capabilities. The homepage reads degree milestones and CV outcomes from those modules. Experience and Résumé share the timeline, education, credential and capability components. The résumé also selects published featured projects directly from the project collection.

Capability evidence uses project IDs and resolves to published case studies. Labels distinguish demonstrated projects from coursework, current learning and planned work. The Home, About and Experience pages provide the context behind the résumé. The site-engineering page reuses the project architecture flow for the build pipeline. The résumé’s print rules live with the other component styles and scope the A4 layout to the résumé.

## Publishing metadata

The base layout supplies titles, descriptions and Open Graph and card metadata. An explicit `SITE_URL` is the production HTTPS origin for canonicals, social image URLs and the sitemap. The Astro sitemap integration reads generated pages, so drafts and error pages stay out of the sitemap. The static robots response advertises the sitemap when it exists.
