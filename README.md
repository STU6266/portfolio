# Steven Kemendics · Developer Portfolio

A portfolio for Steven Kemendics, a junior software developer based in Vienna, Austria. It presents practical software work and the operational experience that informs how Steven approaches it.

[Live portfolio](https://portfolio-2a6d.onrender.com/) · [Site Engineering](https://portfolio-2a6d.onrender.com/site-engineering/) · [GitHub repository](https://github.com/STU6266/portfolio)

The site includes five case studies, Experience and technical capabilities, About, a printable HTML résumé, and a short explanation of how the site is built. AI Workflow Manager is the current homepage focus.

## Layered Systems

The design connects software boundaries, FDM printing layers and operational workflows. A dark technical hero uses CSS layer lines and the steps in a task workflow. Warm content surfaces, a fact strip and project metadata provide a quieter reading area. Manrope and IBM Plex Mono are self-hosted through Astro's Fonts API.

## Architecture

Astro 7 generates static HTML because project content changes at build time. Strict TypeScript checks component props and collection types. MDX combines authored case-study text with Astro components where a structured visual helps. Custom layered CSS keeps design tokens and layout rules inspectable. A small TypeScript script handles the mobile menu.

| Path                                               | Responsibility                                                  |
| -------------------------------------------------- | --------------------------------------------------------------- |
| `src/pages` and `src/layouts`                      | Routes, page structure and shared document markup               |
| `src/components`                                   | Navigation, homepage sections and reusable project presentation |
| `src/content/projects` and `src/content.config.ts` | MDX project entries and validation                              |
| `src/config` and `src/lib`                         | Profile, contact links, navigation, project filtering and URLs  |
| `src/data`                                         | Experience, education, learning credentials and capabilities    |
| `src/styles`                                       | Reset, design tokens, layout, components and utilities          |
| `public`                                           | Favicon and crawler instructions                                |
| `tests`                                            | Vitest, Playwright and axe checks                               |
| `docs`                                             | Architecture, authoring, validation, security and decisions     |

## Local setup

Use Node.js 26 and npm. The npm lockfile pins the dependency tree.

```sh
nvm install
nvm use
npm ci
npm exec -- playwright install chromium firefox webkit
npm run dev
```

For a production preview, run `npm run build` followed by `npm run preview`. Stop any preview using port 4321 before running the browser suite.

| Command                | Purpose                                                     |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start the development server                                |
| `npm run build`        | Generate static files in `dist/`                            |
| `npm run preview`      | Serve the generated build                                   |
| `npm run check`        | Run Astro and TypeScript diagnostics                        |
| `npm run lint`         | Run ESLint                                                  |
| `npm run format`       | Apply Prettier                                              |
| `npm run format:check` | Check formatting                                            |
| `npm run test:unit`    | Run pure project-helper tests                               |
| `npm run test:visual`  | Compare the production preview with five Chromium baselines |
| `npm run test:browser` | Test an existing production build                           |
| `npm run validate`     | Run all checks, build once and test the result              |

## Content and quality

The filename supplies the case-study route ID. Published entries sort by priority, then by ID. The homepage and Work page use `featured` to select projects, and `site.currentProjectId` selects the homepage focus. Case studies can use a simple architecture flow, one screenshot or a gallery of locally optimized screenshots. See [Adding a project](docs/adding-a-project.md).

Personal content lives in typed data modules shared by the homepage, Experience and Résumé. See [Editing personal content](docs/personal-content.md) for the data locations and where to add the final PDF.

Playwright runs the full behavioral and axe suite in Chromium, smoke tests in Chromium, Firefox and WebKit, and five visual comparisons. Lighthouse CI checks representative routes with a local transfer budget. The browser suite verifies the one-page A4 résumé, including when a downloadable PDF is unavailable. See [Testing](docs/testing.md).

Astro generates CSP hashes for bundled scripts and styles, and the production Render site serves additional HTTP security headers. The contact links use email, and fonts are delivered from the site origin. See [Security](docs/security.md).

## Deployment

GitHub Actions runs validation and Lighthouse CI for pull requests and pushes to `main`. Production is a Render Static Site that serves the generated `dist/` directory. See [Deployment](docs/deployment.md) for the build settings, environment variables, live checks and redirects from the legacy Express site.

See the [Release checklist](docs/release-checklist.md) for the remaining manual reviews and résumé PDF approval. Handcrafted Haven links to the original portfolio write-up because its standalone repository is unavailable publicly.

## License and content rights

The [MIT license](LICENSE) applies to the portfolio software. Résumé text, personal information, photographs and project screenshots may have separate rights or ownership. Confirm permission with the relevant rights holder before reusing those materials.

See [Architecture](docs/architecture.md) and [Decision records](docs/decisions/001-use-astro.md) for the reasoning behind the foundation.
