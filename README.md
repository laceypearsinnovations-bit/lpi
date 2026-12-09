# Web Solutions

The bilingual LPI Web Solutions website uses React, TypeScript, and three prerendered pages. Home is at `/`, Service at `/service/`, and Contact at `/contact/`.

## Start locally

Run the commands from [ui/](ui/) with Node.js 24 LTS (`nvm use` if you use nvm).

```sh
cd ui
npm ci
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
npm run preview
```

The production build lives in `ui/dist/client`. See the [prerendering and SEO guide](docs/static-prerendering-seo.md) for public routes, indexing, and caching.
