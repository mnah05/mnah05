# mnah.dev — website documentation

Technical reference for the personal website at <https://mnah.dev>. It explains how the site is built, how content is added, how view counts work, and how changes reach production.

For agent-facing conventions, see [`AGENTS.md`](../AGENTS.md). The Astro migration plan in [`astro-to-react-migration-plan.md`](./astro-to-react-migration-plan.md) is historical and is not a description of the current site.

_Last verified: 4 December 2026 by building and running the site locally and checking production at `mnah.dev`._

## Overview

mnah.dev is the personal site of Md Nauman Athar Hasan: a home page, project write-ups, notes, a resume, and short about/colophon pages.

The site is a **React 19 application built with TanStack Start** and deployed as a **Cloudflare Worker**, not Cloudflare Pages. Most pages are pre-rendered to HTML during the build, but the Worker still runs at request time for the view-count API, sitemaps, redirects, and any route that is not pre-rendered.

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 19 |
| Framework | TanStack Start |
| Routing | TanStack Router, file-based routes |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 plus per-page CSS files |
| Content | Markdown/MDX compiled by `@mdx-js/rollup`, frontmatter via `gray-matter` |
| View counts | Cloudflare D1 (`page_views`, `page_viewers`) |
| Hosting | Cloudflare Workers (`domain-page`) |
| Resume PDF | Tectonic, built from `resume.tex` |
| CI/CD | GitHub Actions on pushes to `main` |

Package versions live in [`package.json`](../package.json); Wrangler configuration lives in [`wrangler.jsonc`](../wrangler.jsonc).

## Architecture

```text
Browser
  │
  ▼
Cloudflare Worker "domain-page"
  ├─ static assets from dist/client (pre-rendered HTML, JS, CSS, fonts, images)
  └─ TanStack Start server entry for:
       ├─ /api/views and /api/views/$slug   → D1 binding DB
       ├─ /sitemap-index.xml, /sitemap.xml  → generated XML
       ├─ /blog and /blog/*                 → redirects to /notes
       ├─ 404 handling
       └─ server rendering for routes without pre-rendered HTML
```

`vite.config.ts` enables TanStack Start prerendering for every route except `.pdf` assets. The build emits pre-rendered pages for home, the projects index and project detail pages, the notes index, about, colophon, resume, and 404. Note detail pages are not emitted in the current build; see [Known issues](#known-issues).

Wrangler points at the generated `dist/server/wrangler.json` during deploys. Edit the root `wrangler.jsonc`, never the generated file.

## Repository layout

| Path | Purpose |
| --- | --- |
| `src/routes/` | File-based routes. Each file exports a TanStack Router route. |
| `src/routeTree.gen.ts` | Generated route tree. Never edit by hand; regenerate with `npm run generate-routes`. |
| `src/router.tsx` | Router factory, scroll restoration, and intent preloading. |
| `src/components/` | Shared UI: header, footer, note layout, project card, view counter, icon, date. |
| `src/content/notes/` | Markdown/MDX notes. The filename is the URL slug. |
| `src/data/projects.ts` | Project content and project detail metadata. |
| `src/data/resume.ts` | Structured data for the web resume. |
| `src/lib/notes.ts` | Note discovery, frontmatter parsing, and MDX component lookup. |
| `src/lib/views.ts` | Client helpers for fetching and formatting view counts. |
| `src/lib/views-server.ts` | D1 queries, viewer hashing, slug validation, JSON responses. |
| `src/lib/views.test.mjs` | Unit tests for view formatting. |
| `src/styles/` | Global styles plus one stylesheet per page type. |
| `public/` | Static assets: favicon, fonts, backgrounds, icons, images, `robots.txt`. |
| `migrations/` | D1 schema migrations for the view counter. |
| `scripts/build-resume.sh` | Builds `public/resume.pdf` with Tectonic. |
| `resume.tex` | Separate LaTeX source for the downloadable resume. |
| `docs/` | Project documentation. |
| `.github/workflows/deploy.yml` | Production deployment pipeline. |

## Routes

| URL | Source | Rendering | Notes |
| --- | --- | --- | --- |
| `/` | `src/routes/index.tsx` | Pre-rendered | Hero, three featured projects, three most recent notes, reading-list link. |
| `/projects` | `src/routes/projects.index.tsx` | Pre-rendered | Projects sorted by year, newest first; expandable build notes. |
| `/projects/$slug` | `src/routes/projects.$slug.tsx` | Pre-rendered per project | Full write-up, stack, links, and a view counter. |
| `/notes` | `src/routes/notes.index.tsx` | Pre-rendered | Notes grouped by publication year with view counts. |
| `/notes/$slug` | `src/routes/notes.$slug.tsx` | Server-rendered on demand | One note, with date, optional update date, hero image, and view counter. |
| `/about` | `src/routes/about.tsx` | Pre-rendered | Rendered through the shared note layout. |
| `/colophon` | `src/routes/colophon.tsx` | Pre-rendered | How the site is made, in the same reading layout. |
| `/resume` | `src/routes/resume.tsx` | Pre-rendered | Web resume with download and print actions. |
| `/blog` | `src/routes/blog.index.tsx` | Redirect | Redirects to `/notes`. |
| `/blog/*` | `src/routes/blog.$.tsx` | Redirect | Redirects to the matching `/notes/*` path. |
| `/api/views` | `src/routes/api.views.ts` | Worker | Batch or single view-count JSON API. |
| `/api/views/$slug` | `src/routes/api.views.$slug.ts` | Worker | Single-slug get/increment API. |
| `/sitemap.xml` | `src/routes/sitemap[.]xml.ts` | Worker | All static pages, notes, and projects; cached for one hour. |
| `/sitemap-index.xml` | `src/routes/sitemap-index[.]xml.ts` | Worker | Points crawlers at `/sitemap.xml`. |
| `/404` | `src/routes/404.tsx` | Pre-rendered | `noindex`; the root route also supplies a not-found component. |

`public/robots.txt` allows all crawlers and advertises `https://mnah.dev/sitemap-index.xml`.

## Content

### Notes

Add a file to `src/content/notes/`:

```text
src/content/notes/my-note.md
```

The slug is the filename without `.md` or `.mdx`, so the URL is `/notes/my-note`.

Frontmatter:

```yaml
---
title: "A readable title"
description: "One sentence used for metadata and previews."
pubDate: "2026-12-04"
updatedDate: "2026-12-10"   # optional
heroImage: "/images/example.png"  # optional
---
```

| Field | Required | Behavior |
| --- | --- | --- |
| `title` | No | Defaults to the slug. |
| `description` | No | Defaults to an empty string. Used in meta tags. |
| `pubDate` | **Yes** | Parsed into a `Date`. A note with a missing or invalid date is silently omitted from all lists, note metadata, and the sitemap. |
| `updatedDate` | No | Shown as “Updated …” on the note page. |
| `heroImage` | No | Rendered above the note body. |

Notes are sorted newest first. The home page shows the three most recent notes; `/notes` shows all of them grouped by year. Both `.md` and `.mdx` work; MDX files may use React components.

Existing notes are in [`src/content/notes/`](../src/content/notes/). Note bodies are compiled by Vite during the build.

### Projects

Projects are data, not Markdown. Edit `PROJECTS` in [`src/data/projects.ts`](../src/data/projects.ts). Each entry has:

| Field | Meaning |
| --- | --- |
| `slug` | URL segment under `/projects/` and the key for its view count. |
| `name` | Display name. |
| `tagline` | One-line summary shown on the project page. |
| `short` | Shorter summary used in metadata and lists. |
| `summary` | Array of paragraphs for the full write-up. |
| `highlights` | Array of “what came out of it” bullet points. |
| `stack` | Technologies shown as tags. |
| `year` | Used for sorting the projects index. |
| `status` | `{ tone: "live" \| "down", label, note }`; `tone` also drives styling. |
| `liveUrl` | Optional external link. |
| `github` | Optional `{ url, note }` with source and a status note. |

The home page features the slugs listed in `featuredSlugs` in [`src/routes/index.tsx`](../src/routes/index.tsx): currently `fishstick`, `nexus`, and `go-analytics`. The projects index includes every entry in `PROJECTS` and sorts by `year` descending. Project pages use `projects/<slug>` as their view-count key.

### Resume

The web resume is driven by [`src/data/resume.ts`](../src/data/resume.ts): name, location, email, links, education, projects, and skill groups.

The downloadable PDF is a separate document authored in [`resume.tex`](../resume.tex). It is not generated from `resume.ts`, so keep the two in sync when facts change. Build it with:

```sh
npm run resume:pdf
```

This requires [Tectonic](https://tectonic-typesetting.github.io/) and writes the git-ignored `public/resume.pdf`. The download button on `/resume` expects that file. Production deploys build it in CI.

## View counter

View counts are stored in D1 and read/written through the Worker. The schema is in [`migrations/`](../migrations):

- `page_views(slug TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0, updated_at TEXT)` with an index on `views DESC`.
- `page_viewers(slug TEXT, viewer_hash TEXT, viewed_at TEXT, PRIMARY KEY (slug, viewer_hash))` with an index on `slug`.

### API

| Method and URL | Behavior |
| --- | --- |
| `GET /api/views?slugs=a,b,c` | Batch lookup. Returns `{ "views": { "a": 12, ... } }`. Input is trimmed and filtered; the endpoint processes at most 50 slugs. The client deduplicates slugs and splits larger sets into batches of 50. |
| `GET /api/views?slug=a` | Single lookup. Returns `{ "slug": "a", "views": 12 }`. |
| `GET /api/views/a` | Single lookup by path. Returns `{ "slug": "a", "views": 12 }`. |
| `POST /api/views` with `{ "slug": "a" }` | Records a view. Returns `{ "slug": "a", "views": 13, "counted": true }`. |
| `POST /api/views/a` | Records a view. Falls back to a JSON body if the path slug is missing or invalid. |

Errors are JSON: `400` for a missing or invalid slug, `500` for a missing D1 binding or an internal failure. All API responses use `cache-control: no-store`.

Slugs must match `^[a-zA-Z0-9._\-/]{1,200}$`. SQL uses bound parameters.

### De-duplication

For a request with a client IP:

1. Compute `viewer_hash = SHA-256(ip + "|" + user-agent)`.
2. Ensure the `page_views` row exists.
3. `INSERT OR IGNORE` into `page_viewers` keyed by `(slug, viewer_hash)`.
4. Increment `page_views.views` only when that insert changed a row.

The IP comes from `CF-Connecting-IP`, falling back to the first `X-Forwarded-For` entry. The raw IP is not stored. Requests without an IP are counted unconditionally.

On the client, `ViewCounter` stores `viewed:<slug>` in `localStorage`. A repeat visit only fetches the current count; the first visit posts to record it. Server-side deduplication still applies when storage is unavailable.

### Local database

The Cloudflare Vite plugin provides a local D1 database during development. Apply migrations locally before expecting counts to work:

```sh
npx wrangler d1 migrations apply domain-page-views --local
```

Production migrations are applied by CI with `--remote`. Do not reset or recreate the production database during a frontend deploy.

## Styling and design constraints

- **White theme only.** There is no dark-mode toggle and no system-theme detection. The root document declares `color-scheme: light` and a white `theme-color`.
- **Links are blue, including visited links**, with a darker blue hover. Shared color variables live in [`src/styles/global.css`](../src/styles/global.css); page-specific CSS must not override link colors.
- The visual language is text-first and editorial: a centered column, hairline borders, restrained line icons, and generous whitespace.
- Tailwind utilities are used in route markup, with page-specific CSS files imported by the routes that need them.
- Body text uses the system sans-serif stack defined in `global.css`.
- Icons come from [Rune Icons](https://www.runeicons.com/icons). Reusable SVGs live in `public/icons/` and are rendered through `src/components/Icon.tsx`; one-off icons may be inline. Decorative icons are hidden from assistive technology.
- Shared page chrome lives in the root route: `Header` (brand plus Projects, Notes, Resume, About) and `Footer`.

## SEO and metadata

Each route defines its own `head()` metadata: title, description, Open Graph title/description/URL, and a canonical URL under `https://mnah.dev`. The root route sets the charset, viewport, favicon, color scheme, and sitemap link. The 404 route adds `robots: noindex`.

When adding a route that should be indexed, add it to `src/routes/sitemap[.]xml.ts` and give it canonical metadata.

## Development

### Prerequisites

- Node.js 22 or newer. CI uses Node 22; the local test run has been verified on Node 24.
- npm (the repository uses `package-lock.json`).
- Tectonic only if you need to rebuild the resume PDF.

### Setup and run

```sh
npm ci
npm run dev
```

`npm run dev` serves the site on <http://localhost:8080>. The Vite Cloudflare plugin provides the Worker runtime and the local D1 binding. Apply local migrations (see above) if you want view counts during development.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with the Cloudflare Worker environment on port 8080. |
| `npm run build` | Regenerates the route tree and runs the client/server build plus prerendering. Output goes to `dist/`. |
| `npm run generate-routes` | Regenerates `src/routeTree.gen.ts`. Run after adding/moving route files. |
| `npm run check` | TypeScript type check with `tsc --noEmit`. Currently fails; see [Known issues](#known-issues). |
| `npm test` | Runs `node --test src/lib/views.test.mjs`. |
| `npm run resume:pdf` | Builds `public/resume.pdf` with Tectonic. |
| `npm run preview` | Vite's preview server. |
| `npm run deploy` | Builds, then deploys with Wrangler. Requires Cloudflare credentials locally. |

A successful build is **not** a type check. Run `npm run check` separately if you need type safety; the known `gray-matter` error currently prevents a clean run.

`npm test` imports TypeScript directly from a `.mjs` test file, so the Node version must support native TypeScript type stripping. It covers view-count formatting only, not the D1 API.

### Adding a route

1. Create the route file under `src/routes/` using the existing naming convention.
2. Run `npm run generate-routes`.
3. Do not hand-edit `src/routeTree.gen.ts`.
4. Add metadata, a sitemap entry if public, and any stylesheet import needed.

## Deployment

### Automatic deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), which:

1. Checks out the repository and installs Node 22 with npm caching.
2. Installs Tectonic and caches its build artifacts.
3. Runs `npm ci`.
4. Builds the resume PDF with `npm run resume:pdf`.
5. Builds the site with `npm run build`.
6. Applies D1 migrations to the remote database on a best-effort basis. A failure here is logged but does not block the deploy, so the view counter cannot take the site down.
7. Deploys with `cloudflare/wrangler-action`.

Required repository secrets:

- `CLOUDFLARE_API_TOKEN` — must be allowed to deploy the Worker and, for migrations, edit D1.
- `CLOUDFLARE_ACCOUNT_ID` — the account that owns the Worker and the `domain-page-views` database.

### Manual deployment

```sh
npm run build
npx wrangler deploy --dry-run   # validate packaging first, optional
npm run deploy
```

Local deploys need a Wrangler login or `CLOUDFLARE_API_TOKEN` in the environment.

### Configuration notes

- The Worker is named `domain-page` and uses the `nodejs_compat` compatibility flag.
- The D1 binding is `DB`, pointing at `domain-page-views` with migrations in `migrations/`.
- Vite rewrites Wrangler's config into `dist/server/wrangler.json` at build time. Change root `wrangler.jsonc`, not generated output.
- Production serves the custom domain `mnah.dev`.

## Troubleshooting

### `/api/views` returns `{ "error": "missing DB binding" }`

The Worker has no `DB` binding. Check `wrangler.jsonc` and make sure local migrations were applied with the `--local` flag during development.

### Notes list is empty or note pages show “Not found”

Known issue, verified against the production build on the date above. The raw-module glob in `src/lib/notes.ts` resolves note files to compiled MDX components, not to their Markdown source text. Frontmatter parsing then finds no `pubDate`, so `getAllNotes()` returns an empty list. The pre-rendered home and `/notes` pages consequently contain no notes, and `/notes/<slug>` renders “Not found” because `getNoteMeta()` cannot find the slug. The sitemap is also missing note URLs for the same reason.

The note content itself is still bundled. The fix is to read the raw note source independently of MDX compilation (for example with a small build-time loader) so `gray-matter` receives the frontmatter text. Verify a fix by building, then checking that `dist/client/notes/index.html` contains a note title and that `/notes/hello-world` renders.

### A view is not incrementing

- Reloading in the same browser with `localStorage` set only reads the count; it does not post again.
- The same IP and user agent count as one viewer per slug by design.
- Local and remote D1 databases are separate. A local migration does not affect production, and a remote migration does not affect local development.
- Check that the slug matches the API's allowed pattern.

### Resume PDF is missing

Run `npm run resume:pdf` before `npm run build` if you need the PDF in a local build. `public/resume.pdf` is git-ignored. CI builds it automatically. Tectonic must be installed and on `PATH`.

### Type check fails on `gray-matter`

`npm run check` currently reports:

```text
src/lib/notes.ts(1,20): error TS7016: Could not find a declaration file for module 'gray-matter'.
```

There are no bundled or installed types for `gray-matter`. Adding a local `declare module "gray-matter"` declaration would resolve it.

## Known issues

| Issue | Impact | Status |
| --- | --- | --- |
| `?raw` note glob resolves to MDX components | Note lists, note pages, and note sitemap entries are empty until fixed | Open; see above |
| Missing `gray-matter` type declarations | `npm run check` fails | Open |
| Notes are not pre-rendered | Relies on Worker rendering for note pages | Related to the note glob issue |

## Maintaining this document

Update this file when routes, scripts, bindings, environment variables, or deployment steps change. Re-run the development and deployment commands after changing them, and update the “Last verified” line with the date and what was checked. Keep `AGENTS.md` for working conventions and this file for the reference description; avoid duplicating details that drift quickly.
