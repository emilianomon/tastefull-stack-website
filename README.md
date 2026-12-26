# tastefull-stack-website

The public website of [tastefull-stack](https://github.com/emilianomon/tastefull-stack): one page about the website, web app, and service templates, and the agents and skills inside them.

## Routes

- `/` — sticky header, framed hero, shared facts, four stacking cards, the start commands, and a framed footer. The hero and the footer show the same themed scene, which stays fixed in the window.
- `/api/preferences/locale` — validated locale preference update.
- `/sitemap.xml` and `/robots.txt` — crawler discovery.
- Every other path — a `303` redirect to `/`. The site has no 404 page.

English, Brazilian Portuguese, and Spanish use the same URLs. The first visit uses the browser language. Cookies keep the chosen language and theme.

## Stack

| Area | Technologies |
|---|---|
| Application | Svelte 5, SvelteKit 3, TypeScript 6/7, Vite 8 |
| Styling | Tailwind CSS 4, shadcn-svelte, Bits UI, Lucide, Host Grotesk, Geist Mono |
| Quality | ESLint 10, svelte-check, native TypeScript |
| Runtime | Node.js 24.18.0, pnpm 11.12.0, adapter-node |
| Delivery | Docker, Fly.io, GitHub Actions |

All package versions are pinned. `AGENTS.md` is the authoritative architecture and contribution guide.

## Start locally

Requirements:

- Node.js `24.18.0`
- pnpm `11.12.0`

```bash
pnpm install
pnpm start:local
```

The application requires no backend or environment variables.

## Commands

| Command | Purpose |
|---|---|
| `pnpm start:local` | Start the development server. |
| `pnpm build` | Build the adapter-node production server. |
| `pnpm preview` | Preview the production build. |
| `pnpm lint:fix` | Apply repository lint fixes. |
| `pnpm lint` | Verify lint rules. |
| `pnpm ts` | Run Svelte and both TypeScript checks. |
| `pnpm check` | Run lint and type verification. |
| `pnpm start:local:docker` | Rebuild and run the production container on port 8080. |
| `pnpm deploy:stg` | Deploy with the Staging Fly configuration. |
| `pnpm deploy:prd` | Deploy with the Production Fly configuration. |

## Architecture

```text
src/routes                    Root layout, footer, and SvelteKit routes
src/routes/(home)             Page sections and their copy
src/atoms                     Styled primitives, such as the icon
src/components                Reusable header, scene, controls, and metadata
src/stores                    Preferences and scene pause of the current request
src/services                  Locale and theme preference behavior
src/sources                   Low-level cookie access
src/consts/repository-links   Links to the tastefull-stack repository
src/consts/routes             Home and section anchors
src/consts/seo                Site identity and social metadata
src/shadcn                    UI primitives
packages/ctw                  Component style definitions
packages/ccm                  Class composition
```

### Redirects

`src/hooks.server.ts` returns `303` to `/` when no route matches or a response has the status 404. This includes unknown API paths, missing files, and every method. `src/hooks.ts` sends missing `/_app` files through the same hook, because SvelteKit answers them before the server hook runs.

### Preferences

The locale and theme services own the supported values and the `tastefull-stack-locale` and `tastefull-stack-theme` cookies. The server hook reads them for each request and sets the document language and theme. The root layout creates one app store for each request through Svelte context.

### Site address

Canonical, sitemap, robots, and social URLs use the origin of the current request. Set `ORIGIN` on the server when the public domain is known.

### Page facts

The versions in `src/routes/(home)/{website,webapp,service}` come from the `package.json` files of tastefull-stack. Update them when the templates change.

## Media and fonts

| Files | Origin | Terms |
|---|---|---|
| `src/assets/tastefull-stack-logo.svg`, `src/assets/favicon.svg` (the official mark) | tastefull-stack, `.github/assets` | Official brand files |
| `src/assets/scene/*` | Original painted scene, made for this website from the shapes and colors of the logo, with a day and a night version | Part of this project |
| `static/tastefull-stack-social-preview.png` | The night scene and the official logo | Part of this project |
| Host Grotesk and Geist Mono | `@fontsource-variable` packages | SIL Open Font License 1.1 |

## Accessibility and responsive behavior

- Supports at least 320×568 CSS pixels without horizontal overflow.
- Mobile navigation exposes its state and closes on Escape, outside interaction, and navigation.
- The background video stays fixed behind the hero and the footer. Each frame has a pause button, and one pause stops both. The video stops when its frame is off screen.
- Reduced motion shows a still image that scrolls with the page, and removes entrance, scroll, and transition effects.
- Cards stack only at widths of at least 64rem and heights of at least 48rem.

## CI/CD and hosting

GitHub Actions validates pull requests that target `release` or `master`. Pushes run the same frozen install, lint, type, and build gates, then deploy:

- `release` → GitHub `Staging` Environment → `fly.io/staging/app.toml`.
- `master` → GitHub `Production` Environment → `fly.io/production/app.toml`.

Before the first deployment:

1. Create the `stg-tastefull-stack-website` and `prd-tastefull-stack-website` Fly applications, or change the names.
2. Configure separate `Staging` and `Production` GitHub Environments.
3. Add a scoped `FLY_API_TOKEN` secret to each environment.
4. Validate both configurations:

```bash
flyctl config validate --config ./fly.io/staging/app.toml
flyctl config validate --config ./fly.io/production/app.toml
```

The multi-stage Docker image serves the adapter-node application on port 8080. No credentials or deployment tokens belong in the repository.
