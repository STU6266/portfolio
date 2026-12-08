# Repository guidance

- Preserve static generation. Keep portfolio content in the validated build-time collection and interaction in small, framework-free scripts.
- Add a dependency only when it has a clear purpose that existing code or platform features cannot serve reasonably.
- Explain rationale, constraints and trade-offs in comments. Use descriptive names for the mechanics.
- Use verified facts for portfolio claims. Keep UI text, code and documentation in English.
- Preserve semantics, keyboard access, visible focus, contrast and reduced-motion behavior.
- Update the relevant tests when behavior changes.
- Run `npm run validate` on Node 26 before reporting completion.
- Preserve strict TypeScript and the production security policy. Fix errors at the source.
- Update visual baselines only for intended changes and review the resulting PNG diffs. Keep preview origins out of production metadata.
