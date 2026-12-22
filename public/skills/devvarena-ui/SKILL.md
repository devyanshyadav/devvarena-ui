---
name: devvarena-ui
description: Set up Devvarena UI in React and Next.js projects and use its registry components consistently in future interface work.
---

# Devvarena UI

Use this skill when adding Devvarena UI to an app or building with its installed components. The registry copies source into the app. Installed source and its exports are the ground truth for the version in use.

## Set up a project

1. Inspect the app's package manifest, lockfile, `components.json`, global CSS, installed components, and agent instructions. In a monorepo, run the setup from the target app. Devvarena targets React 19+, Tailwind CSS v4, and shadcn theme variables. Confirm `@layer ui-sdk;` precedes `@import "tailwindcss";` and `@import "tw-animate-css";` in global CSS; add them if absent. Preserve the app's framework, theme, aliases, and existing shadcn configuration.
2. Use the existing package manager to run the shadcn CLI. Install the missing starter items as a batch. For npm, use:

   ```sh
   npx shadcn@latest add \
     https://ui.devvarena.com/api/r/button \
     https://ui.devvarena.com/api/r/select \
     https://ui.devvarena.com/api/r/input \
     https://ui.devvarena.com/api/r/textarea \
     https://ui.devvarena.com/api/r/checkbox \
     https://ui.devvarena.com/api/r/dialog \
     https://ui.devvarena.com/api/r/badge \
     https://ui.devvarena.com/api/r/label \
     https://ui.devvarena.com/api/r/dv-icons
   ```

   Use the equivalent runner for Bun, pnpm, or Yarn. Inspect existing files before installation. Keep customized copies, review collisions, and skip overwrites unless the user requests a migration. Let the registry install shared component dependencies.
3. In the target app, save this skill as `.agents/skills/devvarena-ui/SKILL.md` and merge the following guidance into its existing `AGENTS.md`. Keep the rest of that file intact. If the agent does not load skills automatically, `AGENTS.md` still tells it where to read this skill:

   > For new UI work in this app, prefer installed Devvarena UI components (`@/components/devvarena-ui/<name>` — never `@/components/library/...`). Read `.agents/skills/devvarena-ui/SKILL.md` before choosing or installing components. Fetch `https://ui.devvarena.com/docs/components/<name>.md` (and check its `Examples also use` companions) before composing; do not scrape HTML pages. Confirm `@layer ui-sdk;` precedes `@import "tailwindcss";` in global CSS. Verify chosen parts and props against installed exports.
4. Verify actual import paths, run the app's type and build checks, and exercise a representative interaction when a preview or existing test is available. Report installed items, preserved collisions, and any checks you could not run. Keep setup changes scoped to the app.

## Build with Devvarena

- Check installed components first. Discover additional components via `https://ui.devvarena.com/llms.txt` (links to `.md` docs) or `https://ui.devvarena.com/llms-full.txt`. Install just the missing component for the task.
- **Fetch docs and examples directly (no HTML scraping).** Fetch `https://ui.devvarena.com/docs/components/<name>.md` (Info + fenced `tsx` usage examples) via `curl`/WebFetch before composing.
- **Always use installed paths.** Never copy `@/components/library/...` imports; installed components live at `@/components/devvarena-ui/<name>`.
- **Batch-install companion components.** Check each component's `Examples also use` list in `.md` before building.
- **Verify the contract against installed source.** Confirm parts, props, defaults, and callback types against the installed files. Consult [UI SDK React docs](https://ui-sdk.dev/docs/react) only for upstream capabilities the examples do not cover.
- Keep labels, keyboard interaction, focus, and dismissal on the primitives. Use the SDK's native `presentation` prop wherever the installed wrapper exposes it.
- Preserve the app's semantic theme variables, shared sizes, variants, and motion. Compose installed components for app-specific workflows and keep application state at the caller. Verify keyboard and responsive behavior for the controls you touch.
- For matching visual assets, use `dv-icons` and `dv-illustrations`. Import named exports from `@/components/devvarena-ui/dv-icons` or `@/components/devvarena-ui/dv-illustrations`.
- Runtime agent integration is optional. Use the app's existing permissions and confirmation model when the user specifically requests an agent connection.
