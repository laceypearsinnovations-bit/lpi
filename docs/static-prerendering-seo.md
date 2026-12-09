# Static Prerendering and SEO Architecture

React Router renders public routes to HTML in `ui/dist/client` during the build. The browser hydrates that markup for interactions.

## Add a public page

1. Register the route in `ui/src/routes.ts` and add its pathname to `prerender` in `ui/react-router.config.ts`. Use `/example` in the build configuration and `/example/` in public links for the generated `example/index.html`.
2. Render the page's primary heading, copy, and links in the route component. Use `PageMetadata` with a unique title, and a concise description. Keep browser-only work in effects or event handlers.
3. From the repository root, run `npm run build` and `npm run preview:cloudflare`. Check the HTML, load the route directly, refresh it, and verify that unknown URLs return 404.

## Indexing

Home, Service, and Contact include prerendered titles, descriptions, and Open Graph metadata. Configure absolute canonical URLs, social share image URLs, and a sitemap when the public host and domain are confirmed. Use the final public URLs for those entries, including any trailing slash.

## Static output

The build includes `404.html` and removes the generic SPA fallback. [wrangler.jsonc](../wrangler.jsonc) serves `ui/dist/client` as Cloudflare Workers Static Assets. Directory routes such as `/service/` and `/contact/` resolve to their own `index.html` files. Unknown paths, including `/api/*` until an API exists, return HTTP 404.

[ui/public/_headers](../ui/public/_headers) sets security headers and immutable caching for fingerprinted files under `/assets/`. HTML and unversioned images use Cloudflare's default revalidation policy.
