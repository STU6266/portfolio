# Generate static pages

## Context

The portfolio content changes with source revisions.

## Decision

Render each published page at build time and serve the output with static hosting.

## Alternatives Considered

Server-side rendering could read data on each request. The current content has no request-time data dependency.

## Consequences

The hosting surface is small. Content edits require a new build.
