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
| Runtime | Node.js 24.18.0, pnpm 12.30.1, adapter-node |
| Delivery | Docker, Railway, GitHub Actions |

All package versions are pinned. `AGENTS.md` is the authoritative architecture and contribution guide.

## Start locally

Requirements:

- Node.js `24.18.0`
- pnpm `12.30.1`

```bash
pnpm install
pnpm start:local
```

The application requires no backend or environment variables. `SEARCH_INDEXING` is optional, see [CI/CD and hosting](#cicd-and-hosting).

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
| `pnpm deploy:stg` | Deploy the working tree to the Railway staging service. |
| `pnpm deploy:prd` | Deploy the working tree to the Railway production service. |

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

Canonical, sitemap, robots, and social URLs use the origin of the current request, so each public domain names itself.

### Page facts

The versions in `src/routes/(home)/{website,webapp,service}` come from the `package.json` files of tastefull-stack. Update them when the templates change.

## Media and fonts

| Files | Origin | Terms |
|---|---|---|
| `src/assets/tastefull-stack-logo.svg`, `src/assets/favicon.svg` (the official mark) | tastefull-stack, `.github/assets` | Official brand files |
| `src/assets/scene/*` | Original painted scene, made for this website: the three tiles of the logo in a landscape, with a day and a night version | Part of this project |
| `static/tastefull-stack-social-preview.png` | The night scene and the official logo | Part of this project |
| Host Grotesk and Geist Mono | `@fontsource-variable` packages | SIL Open Font License 1.1 |

## Accessibility and responsive behavior

- Supports at least 320×568 CSS pixels without horizontal overflow.
- Mobile navigation exposes its state and closes on Escape, outside interaction, and navigation.
- The background video stays fixed behind the hero and the footer. Each frame has a pause button, and one pause stops both. The video stops when its frame is off screen.
- Reduced motion shows a still image that scrolls with the page, and removes entrance, scroll, and transition effects.
- Cards stack only at widths of at least 64rem and heights of at least 48rem.

## CI/CD and hosting

GitHub Actions validates pull requests that target `release` or `master`. The Lint, Type Check, and Build jobs run independently, each with its own frozen installation. The Build job also builds the production container. It checks `/`, `/robots.txt`, `/sitemap.xml`, and the redirect of an unknown path.

Only pushes to `release` and `master` deploy, after the three jobs pass. The Deploy job runs `railway up --ci` for the `Institutional Website` service of the Railway project `tastefull-stack`. The command waits for the build and the health check. Manual workflow runs and pull requests run validation only.

| Branch | GitHub Environment | Railway environment | Public domain |
|---|---|---|---|
| `release` | `Staging` | `staging` | `tastefull-stack.stg.coolab.app` |
| `master` | `Production` | `production` | `tastefull-stack.coolab.app` |

Each GitHub Environment needs a `RAILWAY_TOKEN` secret with a Railway project token for its own Railway environment. Before `pnpm deploy:stg` or `pnpm deploy:prd`, install Railway CLI 5.91.2 and run `railway login`.

Railway builds the root `Dockerfile`. The multi-stage image installs pnpm 12.30.1 with npm before its frozen installation. The adapter-node application listens on `0.0.0.0:8080`. In each Railway environment, the service runs one replica in `us-east4`. Railway checks `GET /` before it routes traffic to a new deployment. These service settings are managed in Railway.

The staging service sets `SEARCH_INDEXING=disabled`. Every staging page, endpoint, and unknown-path redirect then sends the `X-Robots-Tag: noindex, nofollow` header. Static files do not send it. Production leaves this variable unset. `src/env.ts` declares the variable.

No credentials or deployment tokens belong in the repository.
