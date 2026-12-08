# Use Astro

## Context

The portfolio needs shared layouts, typed project content and a small responsive navigation script.

## Decision

Use Astro pages and components, with MDX for case-study bodies.

## Alternatives Considered

Hand-authored HTML would duplicate layouts. A client-rendered framework would require a browser runtime for content that can be rendered at build time.

## Consequences

Astro provides routing and layout conventions. Maintainers need to keep Astro integrations aligned with the framework version.
