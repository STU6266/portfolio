# Use a build-time project collection

## Context

Project metadata appears in multiple views and needs consistent validation.

## Decision

Store entries in MDX, validate frontmatter with Zod and use collection IDs for routes.

## Alternatives Considered

Hard-coded page props would repeat content. A CMS would introduce an external service for a small authored collection.

## Consequences

Invalid metadata fails validation. Writers edit content through the repository.
