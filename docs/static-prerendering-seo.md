# Static Prerendering and SEO Architecture

React Router renders public routes to HTML in `ui/dist/client` during the build. The browser hydrates that markup for interactions.

## Add a public page

1. Register the route in `ui/src/routes.ts` and add its pathname to `prerender` in `ui/react-router.config.ts`. Use `/example` in the build configuration and `/example/` in public links for the generated `example/index.html`.
2. Render the page's primary heading, copy, and links in the route component. Use `PageMetadata` with a unique title, and a concise description. Keep browser-only work in effects or event handlers.
3. From `ui/`, run `npm run build` and `npm run preview`. Check the HTML, load the route directly, refresh it, and verify that unknown URLs return 404.

## Indexing

Home, Service, and Contact include prerendered titles, descriptions, and Open Graph metadata. Configure absolute canonical URLs, social share image URLs, and a sitemap when the public host and domain are confirmed. Use the final public URLs for those entries, including any trailing slash.

## Static output

The build includes `404.html` and removes the generic SPA fallback. Configure the eventual host to serve the static directory and return a 404 status for missing paths. When deploying, use long-lived caching for fingerprinted assets and revalidation for HTML.
