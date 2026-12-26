---
applyTo: "**/*.{css,scss}"
---

# CSS and SCSS Instructions

## Styling system
- Use the shared MUI theme and design tokens as the source of truth.
- Prefer MUI components and `sx` for component-level styling. Use CSS or SCSS for genuinely global styles or where the existing project pattern requires a stylesheet.
- Do not introduce another styling framework or duplicate theme values without an agreed reason.
- Keep global styles limited to genuinely global concerns; avoid selectors that unintentionally affect unrelated components.

## Responsive design and accessibility
- Follow the application's established breakpoints and responsive layout conventions.
- Preserve visible keyboard focus; if changing a focus indicator, provide a clear replacement.
- Do not communicate meaning through colour alone.
- Respect reduced-motion preferences when adding non-essential animation.
