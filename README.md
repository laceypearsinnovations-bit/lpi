# Web Solutions

The bilingual LPI Web Solutions website uses React, TypeScript, and three prerendered pages. Home is at `/`, Service at `/service/`, and Contact at `/contact/`.

## Start locally

Run the commands from the repository root with Node.js 24 LTS.

```sh
npm ci
npm ci --prefix ui
npm run dev
```

## Update the website

- Edit the English and Spanish copy, site name, and page metadata in [the translation files](ui/src/assets/locales). Update the site name in [the static 404 page](ui/public/404.html) as well.
- Update page layouts in [ui/src/pages](ui/src/pages), shared navigation in [SiteLayout.tsx](ui/src/components/layout/SiteLayout.tsx), and theme defaults in [AppTheme.tsx](ui/src/components/AppTheme.tsx).
- Project inquiries go to `info@LPIwebsolutions.com` by default. To override the public inbox, set `VITE_CONTACT_EMAIL` in the local or deployment build environment. See [ui/.env.example](ui/.env.example).

## Build and preview

```sh
npm run lint
npm run build
npm run deploy:check
npm run preview:cloudflare
```

The production build lives in `ui/dist/client`. Use `npm run preview` for Vite's static preview or `npm run preview:cloudflare` to test Cloudflare routing and headers locally. The deployment check is a dry run.

## Cloudflare Workers Builds

In **Workers & Pages → your Worker → Settings → Build**, verify the existing GitHub connection and branch mapping. Keep `main` for production, `dev` for development preview, and `staging` for preproduction preview. Match the connected Worker name to `name` in [wrangler.jsonc](wrangler.jsonc). The repository config uses `lpi-web-solutions`.

| Setting | Value |
| --- | --- |
| Root directory | Repository root (`/`) |
| Build command | `npm ci --prefix ui && npm run build` |
| Production deploy command | `npm run deploy` |
| Preview command for Worker Previews | `npx wrangler preview` |

Workers Builds installs the root dependencies before the build command installs the UI dependencies. If the Worker uses legacy previews, keep its existing preview command. Set any `VITE_CONTACT_EMAIL` override under **Build variables and secrets** so Vite can read it at build time. See the [Cloudflare build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) and [prerendering and SEO guide](docs/static-prerendering-seo.md).
