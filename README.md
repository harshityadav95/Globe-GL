# Globe-GL Dashboard

Single-page dashboard that aggregates major globe.gl examples into a searchable, shareable catalog.

## Quick start

- Dev: `cd web && npm install && npm run dev` then open the printed local URL.
- Build: `cd web && npm run build` outputs to `web/dist`.

## Features

- Catalog-driven, lazy-loaded examples
- Schema-based controls auto-rendered
- Fuzzy search with keyboard navigation
- URL deep links for selected example and config
- Data cache with TTL and localStorage
- Error boundary and empty states
- GitHub Pages deployment workflow

## Adding an example

1. Create `web/src/examples/yourExample.ts` exporting:
   - `meta` with id/title/description/category/tags
   - `controls` schema
   - `apply(globe, values)` that configures the globe instance
2. Wire loader in `web/src/lib/exampleLoader.ts`
3. Add to `web/src/examples/catalog.ts`

See `web/src/examples/_template.ts` for guidance.

## Deployment

- GitHub Actions workflow at `.github/workflows/deploy.yml` builds the `web` project and deploys the `dist` folder to GitHub Pages.
- Vite `base` is set to `/Globe-GL/` in production for correct asset paths.

