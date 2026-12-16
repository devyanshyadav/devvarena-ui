# Contributing to Devvarena UI

Thank you for your interest in contributing to **Devvarena UI**! Every bug report, documentation improvement, and pull request helps make the library better.

## Getting Started

1. Fork the repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/devvarena-ui.git
   cd devvarena-ui
   ```
2. Install dependencies with Bun (`1.3.3` on Node.js `22.x`):

   ```bash
   bun install
   ```
3. Start the local dev server:

   ```bash
   bun run dev
   ```

## Adding a New Component

Use the built-in scaffolder with a lowercase kebab-case name:

```bash
bun run component:add my-component
# Preview affected paths without writing:
bun run component:add my-component --dry-run
```

This creates:

- `src/components/library/<name>/index.tsx`
- `src/components/library/<name>/examples/demo.tsx`
- `content/docs/components/<name>.mdx`
- Entries in `registry.json` and `content/docs/components/meta.json`

If you add extra files or npm dependencies inside a component folder, sync the registry manifest:

```bash
bun run registry:sync:deps
```

## Engineering Guidelines

- **Semantic tokens only** — Use shadcn theme tokens (`bg-card`, `text-foreground`, `border-border`, `rounded-lg`, etc.) so components adapt automatically to any light/dark or custom theme.
- **Shared layout & motion tokens** — Source control sizes, focus rings, concentric inner radii (`concentricRadius`), surface insets (`surfacePadding`), `partClass`, and sliding highlights (`slidingHighlight`) from `src/lib/devvarena-ui.ts`.
- **Icons** — Use `lucide-react` inside library components so installed registry files stay lightweight.
- **Accessibility & RTL** — Use logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`), preserve keyboard navigation and ARIA semantics, and respect `prefers-reduced-motion`.
- **Server-safe boundaries** — Omit `'use client'` on pure layout/styling components with no hooks or browser event handlers.

## Verification Checklist

Before opening a pull request, make sure every check passes with zero errors:

```bash
bun run lint
bun run types:check
bun run registry:check
bun run test
bun run build
```

## Pull Request Process

1. Create a focused branch from `main` (e.g., `feat/stepper-component` or `fix/select-focus-ring`).
2. Keep PRs scoped to a single feature or fix.
3. Include screenshots or short screen recordings for visual or interactive changes.
4. Ensure CI checks pass and describe what changed and how you verified it in the PR description.

## Code of Conduct

This project adheres to the [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.
