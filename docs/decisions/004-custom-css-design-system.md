# Use custom CSS with cascade layers

## Context

The Layered Systems direction requires a shared color palette, type scale and responsive layouts.

## Decision

Use CSS custom properties with an explicit cascade order.

## Alternatives Considered

A UI library would supply ready-made patterns but add a visual system and dependencies beyond this scope.

## Consequences

Styles remain readable in browser tools. The repository owns component states and responsiveness.
