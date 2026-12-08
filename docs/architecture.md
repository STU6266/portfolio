# Architecture

## Static generation

Astro renders the homepage and work index at build time. The case-study route uses `getStaticPaths()` to generate one page per published project. `CaseStudyLayout` presents project metadata, screenshot media when present and the MDX body inside `BaseLayout`. The output is HTML, CSS, a bundled navigation script and local assets.

## Content and presentation

The glob loader reads project MDX files. A Zod discriminated union validates the metadata for architecture, image and gallery entries. For image variants, Astro resolves local assets with intrinsic image metadata. The shared screenshot component generates responsive WebP files during the build. The first screenshot also serves as the card preview.

`src/lib/projects.ts` excludes drafts and orders published work by ascending priority. Entries without an explicit priority follow, and the entry ID breaks ties. The homepage and Work page use the same ordering. The homepage renders featured entries, while the Work page groups them into featured and additional work.

The central site configuration holds profile facts, contact details, navigation and one current-project ID. The focus panel reads the configured entry's summary, stack and optional workflow. If the ID is missing or belongs to a draft, the hero renders without a focus panel. MDX owns project-specific prose and defines diagram values when it uses `ArchitectureFlow`.

## CSS and client behavior

The cascade order is `reset`, `tokens`, `base`, `layout`, `components` and `utilities`. `global.css` establishes that order and imports each stylesheet. Reset normalizes the HTML elements used here. Tokens define color and spacing. Base holds type and focus defaults. Layout defines containers and common arrangements. Navigation, home, projects and shared UI define component styling. Utilities handle skip-link positioning and reduced motion.

The pages and screenshot galleries render in Astro. A responsive menu needs a disclosure button, a media query and click and Escape handlers, which fit in one framework-free script.
