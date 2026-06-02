Design system for Pranayuv frontend UI (catalog)

Purpose
-------
This folder contains shared design tokens and UI primitives used by the catalog and related components. Centralizing tokens and shared styles ensures a consistent brand (white + navy) across the app.

Files
-----
- `tokens.css` — design tokens (colors, spacing, radii, shadows, typography, breakpoints). Update values here to affect the system globally.
- `layout.css` — shared layout utilities and catalog page layout (containers, header, search input, catalog body). Global by design.
- `buttons.css` — shared button and badge styles (`.btn`, `.btn-primary`, `.badge`, etc.). Reusable across components.
- `modal.css` — modal surface, overlay and responsive rules. Global utility for modal components.
- `catalog.css` — catalog-specific global utilities (product grid, logo). Keep only layout utilities that are reused by multiple components.

Guidelines / Naming conventions
------------------------------
- Tokens: `--color-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--bp-*`.
- Global classes: low-specificity layout classes (container, catalog-page, product-grid).
- Component styles: use CSS Modules with descriptive names (e.g., `ProductCard.module.css`) to avoid collisions.
- Buttons and badges: use `.btn` and `.badge` utilities and extend with modifier classes (`.btn-primary`, `.badge-stock-in`).

Global vs Module-scoped
------------------------
- Global: `tokens.css`, `layout.css`, `buttons.css`, `modal.css`, `catalog.css` — used across pages and components.
- Module-scoped: component CSS Modules in `frontend/components/*.module.css` — local to the component and preferred for component-specific styling.

Maintenance
-----------
- Prefer adding tokens in `tokens.css` for system-wide changes.
- Add new reusable utilities to `layout.css` or `buttons.css` as appropriate.
- Keep component modules focused on layout internals and avoid duplicating token values.
