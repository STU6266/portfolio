# Adding a project

1. Create a lowercase, hyphenated `.mdx` file under `src/content/projects/`. For example, `project-name.mdx` gets the entry ID `project-name`.
2. Fill in the frontmatter below. Keep `draft: true` while preparing the entry.
3. Choose `heroVariant: architecture` for text and optional flow diagrams. For genuine screenshots, choose `image` for one or `gallery` for two or more.
4. Write the case study in English, with body headings starting at level two. Describe the problem, your contribution, current scope and trade-offs using verified information.
5. Set `draft: false` when the entry is ready. Run `npm run validate`.
6. Open `/work/project-name` in the production preview. Check its links, media and heading order. Verify placement on `/work` and on the homepage if it is featured.

## Ordering and visibility

Set `priority` to a positive integer to position an entry. Lower values come first. Entries without a priority follow prioritized entries, and ties use the entry ID. Set `featured: true` to include a published entry in Selected work on the homepage and Featured work on the Work page. Other published entries appear in Additional work.

Set `site.currentProjectId` in `src/config/site.ts` to the published entry ID you want to show in Current focus. The panel gets its summary and first five technologies from the entry. Define `focusSteps` if a short workflow adds context. Use `draft: true` to hide an unfinished entry from every page and remove its generated route.

## Screenshots

Store genuine local screenshots under `src/assets/projects/`. Add an entry like the one below for each screenshot. The first screenshot is also used in a featured card. Write alt text that describes the meaningful interface and use captions to add context.

```yaml
heroVariant: image
screenshots:
  - src: ../../assets/projects/your-project-dashboard.png
    alt: Dashboard listing saved reports with a button to export the selected report.
    caption: The dashboard gives access to saved reports and exports.
```

Astro reads dimensions from the source image and builds responsive WebP files. The markup reserves the image's aspect ratio and prioritizes the first case-study screenshot. Card previews and subsequent gallery images load lazily.

## Architecture flows

Import and use `ArchitectureFlow.astro` in the MDX body. Give it a descriptive title and provide the steps in the order they happen.

```mdx
import ArchitectureFlow from "../../components/projects/ArchitectureFlow.astro";

## Architecture

<ArchitectureFlow
  title="Report export flow"
  steps={["Select a report", "Validate the selection", "Generate the export"]}
/>
```

## Frontmatter reference

| Field                                                 | Requirements                                                                                                                                                                                                                  |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`, `summary`, `category`, `statusLabel`, `role` | Non-empty strings                                                                                                                                                                                                             |
| `status`                                              | `concept`, `alpha`, `in-progress`, `live`, `completed` or `archived`                                                                                                                                                          |
| `year`                                                | Integer between 1900 and 9999                                                                                                                                                                                                 |
| `featured`                                            | Boolean, defaults to false                                                                                                                                                                                                    |
| `priority`                                            | Optional positive integer                                                                                                                                                                                                     |
| `draft`                                               | Boolean, defaults to true                                                                                                                                                                                                     |
| `updatedAt`                                           | Optional ISO calendar date, quoted as `"YYYY-MM-DD"`                                                                                                                                                                          |
| `stack`, `demonstrates`                               | Arrays with at least one non-empty string each                                                                                                                                                                                |
| `focusSteps`                                          | Optional array of at least two non-empty steps                                                                                                                                                                                |
| `links`                                               | Optional HTTPS `github` and `live` URLs. Published entries need a link unless `privateSource: true`. For private code use `links: {}` or a public demo only. Use `githubLabel` to describe a specific source file or write-up |
| `heroVariant`                                         | `architecture`, `image` or `gallery`                                                                                                                                                                                          |
| `screenshots`                                         | Omit for `architecture`. For `image`, give one local `src` with `alt` and an optional `caption`. For `gallery`, give at least two                                                                                             |
| `accent`                                              | `accent` (default) or `brand`                                                                                                                                                                                                 |
