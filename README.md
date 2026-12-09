# 2Audi Digital Printing

## Sanity Studio setup

The Sanity Studio is scaffolded separately from the Vite website. The website
continues to use its existing local data; adding content to Sanity does not
change the production frontend.

1. Create a Sanity account/project at <https://www.sanity.io/manage> and create
   a dataset for it (for example, `production`).
2. Copy `.env.example` to `.env`. Set `SANITY_STUDIO_PROJECT_ID` to the new
   project's ID and `SANITY_STUDIO_DATASET` to the dataset name. `.env` is
   ignored by Git; do not put API tokens or secrets in it or commit it.
3. From the project root, run `npx sanity login`, then `npm run studio`.
   Open <http://localhost:3333> to edit Product and Hero banner documents.
4. Enter or import the product and banner content in the Studio. Existing
   website content is not automatically copied to Sanity.

The Studio schema follows the current product data (`detail`, `specifications`,
and `benefits` included). Hero banners have image, alt text, order, and active
fields; the current image slider does not use per-banner heading fields.

Before owners can edit content used by the live website, the Sanity project and
dataset must exist, Studio access must be configured, and the frontend still
needs a separate integration to query published Sanity documents instead of
the current local data. The Studio also needs deployment (for example, run
`npx sanity deploy` after choosing/configuring its hostname) before it is
available to editors online. No live frontend connection or deployment is
configured by this scaffold.

## Development commands

- `npm run dev` — Vite website
- `npm run build` — website type-check and production build
- `npm run lint` — ESLint
- `npm run studio` — local Sanity Studio (requires both `.env` settings)
- `npm run studio:build` — build the Studio
