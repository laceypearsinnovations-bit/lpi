# AGENTS.md

## Project


The primary objective is to build a secure, performant, accessible, responsive, and search-engine-friendly web application suitable for public internet deployment.

Cloudflare Workers with Static Assets is the current deployment platform. GitHub is connected to Cloudflare Workers Builds, and `wrangler.jsonc` configures deployment.

Do not introduce backend services or infrastructure unless the application's requirements justify them.

Favor simplicity, maintainability, security, and production reliability over unnecessary abstraction.

---

## Development

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Run tests when configured:

```bash
npm run test
```

Use only scripts actually defined in `package.json`. Do not assume optional scripts exist.

---

## General Rules

- Use TypeScript.
- Do not convert TypeScript files to JavaScript.
- Respect existing project architecture and conventions.
- Prefer existing project patterns over introducing new libraries.
- Do not install npm packages unless necessary.
- Before installing a package, explain why existing dependencies cannot solve the problem.
- Keep changes scoped to the requested task.
- Do not refactor unrelated files.
- Preserve existing behavior unless explicitly instructed otherwise.
- Reuse existing components and utilities.
- Avoid duplicated logic.
- Avoid unnecessary complexity and premature abstraction.
- Do not introduce unused files, dependencies, services, or configuration.
- Avoid hardcoded configuration values that should be environment-specific.
- Never silently remove existing functionality.
- Use clear and descriptive names for components, functions, and variables.

### Implementation Priorities

When evaluating implementation approaches, prioritize:

1. Correctness
2. Security
3. User experience
4. Accessibility
5. Performance
6. Maintainability
7. Simplicity

---

## React

- Prefer functional components and hooks.
- Keep components reasonably small and focused.
- Extract reusable logic when it improves clarity.
- Do not add unnecessary state.
- Avoid unnecessary `useEffect` usage.
- Preserve responsive behavior.
- Use semantic HTML whenever possible.
- Avoid unnecessary rerenders.
- Avoid deeply nested component hierarchies.
- Do not introduce global state management unless justified.
- Use appropriate loading, error, success, and empty states.
- Clean up subscriptions, listeners, and asynchronous effects.
- Avoid direct DOM manipulation unless necessary.
- Do not use `dangerouslySetInnerHTML` with untrusted content.
- Keep business logic separate from presentation when practical.

---

## TypeScript

- Use explicit types where they improve reliability and readability.
- Avoid `any` unless justified.
- Prefer `unknown` over `any` for untrusted data.
- Define types for API responses, form data, and domain models.
- Handle potentially null or undefined values safely.
- Do not suppress TypeScript errors without documenting the reason.
- Validate runtime data at trust boundaries; TypeScript types alone are not runtime validation.

---

## Responsive Design

All publicly accessible pages must work across desktop, tablet, and mobile screen sizes.

Requirements:

- Use mobile-first responsive design where practical.
- Avoid fixed widths that cause horizontal overflow.
- Ensure navigation works on touch devices.
- Maintain readable text at smaller screen sizes.
- Ensure buttons and interactive elements are touch-friendly.
- Optimize image sizing for different viewports.
- Prevent overlapping elements and layout shifts.
- Test common viewport sizes, including 320px and 375px mobile widths.
- Support landscape orientations when applicable.
- Ensure forms are usable on mobile devices.

Do not sacrifice usability for visual effects.

---

## UI / UX

- Maintain consistent typography, spacing, colors, and component styling.
- Use clear visual hierarchy.
- Keep primary calls to action easy to locate.
- Provide visual feedback for user interactions.
- Use clear, actionable error messages.
- Prevent accidental duplicate form submissions.
- Avoid unnecessary animations and visual clutter.
- Use transitions only when they improve the experience.
- Respect `prefers-reduced-motion`.
- Ensure interactive elements have appropriate hover, focus, active, and disabled states.
- Avoid introducing modal dialogs or intrusive overlays without justification.
- Do not use misleading interface elements or deceptive conversion patterns.

### Landing Page Requirements

For landing pages, prioritize:

- Clear value proposition above the fold.
- A visible primary call to action.
- Concise and scannable content.
- Clear explanation of the product or service.
- Relevant product imagery or demonstrations.
- Trust-building information where supported by real evidence.
- Simple navigation.
- Minimal friction in contact, signup, or purchase flows.

Do not invent testimonials, customer counts, certifications, guarantees, or product claims.

---

## Accessibility

Target WCAG 2.2 Level AA where applicable.

Requirements:

- Use semantic HTML landmarks and heading hierarchy.
- Provide descriptive alternative text for meaningful images.
- Use empty alternative text for purely decorative images.
- Ensure interactive elements are keyboard accessible.
- Provide visible keyboard focus indicators.
- Maintain sufficient text/background contrast.
- Associate form inputs with labels.
- Provide accessible validation errors.
- Do not rely exclusively on color to convey meaning.
- Use ARIA attributes only when native HTML semantics are insufficient.
- Ensure links and buttons have accessible names.
- Avoid inaccessible custom controls.
- Ensure content remains usable at 200% zoom.
- Avoid trapping keyboard focus.

Accessibility must be considered during implementation rather than added only at the end.

---

## SEO

Public landing pages must support search engine discovery and indexing when intended to be indexed.

Requirements:

- Provide a unique, descriptive page title.
- Provide a relevant meta description.
- Use appropriate semantic heading structure.
- Include a primary H1 describing the page.
- Use descriptive URLs.
- Provide canonical URLs when appropriate.
- Configure Open Graph metadata for social sharing.
- Configure social preview images where available.
- Include meaningful alternative text for relevant images.
- Avoid duplicate or misleading metadata.
- Ensure important content is available to search engine crawlers.
- Configure `robots.txt` where applicable.
- Provide a sitemap for indexable public pages where appropriate.
- Ensure production pages intended for indexing are not marked `noindex`.
- Avoid broken internal links.

### React SPA SEO

Because this application uses React and Vite:

- Do not assume that client-rendered metadata and content are reliably processed by every crawler.
- Evaluate whether static HTML, prerendering, or server rendering is necessary for important public content.
- Prefer build-time metadata for static landing pages.
- Ensure social preview metadata is present in the HTML returned to crawlers.
- Do not introduce a new rendering framework solely for SEO without explaining the benefit and tradeoffs.

Use build-time static HTML for the designated public routes. Follow the [Static Prerendering and SEO Architecture](docs/static-prerendering-seo.md) guide when changing rendering, public routes or metadata, or Cloudflare asset routing.

SEO functionality should be proportional to the application's requirements.

---

## Performance

Public landing pages should prioritize fast initial loading and smooth interaction.

### Performance Targets

Use Google's Core Web Vitals as production performance targets at the 75th percentile of real-user visits:

- Largest Contentful Paint (LCP): 2.5 seconds or less.
- Interaction to Next Paint (INP): 200 milliseconds or less.
- Cumulative Layout Shift (CLS): 0.1 or less.

Target Lighthouse performance scores of 90 or higher where practical, but do not treat synthetic scores as guarantees of real-user performance.

### Optimization Requirements

- Minimize unnecessary JavaScript.
- Avoid oversized dependencies.
- Use code splitting and lazy loading when beneficial.
- Optimize images before deployment.
- Prefer WebP or AVIF when appropriate.
- Specify image dimensions or aspect ratios to prevent layout shifts.
- Lazy load below-the-fold images where appropriate.
- Do not lazy load critical above-the-fold imagery without justification.
- Avoid unnecessarily loading large video files.
- Use responsive media sources.
- Avoid unnecessary third-party scripts.
- Minimize render-blocking resources.
- Use caching appropriately for static assets.
- Avoid unnecessary network requests.
- Keep animations lightweight.
- Respect reduced-motion preferences.

Do not add optimization complexity without a measurable or reasonable benefit.

---

## Images and Media

- Store static assets in appropriate project directories.
- Use descriptive filenames.
- Optimize assets for web delivery.
- Preserve image aspect ratios.
- Do not stretch product images.
- Avoid unnecessarily large media files.
- Provide alternative text for meaningful images.
- Use lazy loading for noncritical media.
- Avoid autoplaying video with sound.
- If videos autoplay, ensure they are muted and appropriate accessibility controls are available.
- Use a poster image when appropriate.
- Ensure video content does not prevent the page from becoming interactive.
- Do not modify original product imagery unless explicitly requested.

---

## Forms and User Input

Any public form must be treated as an untrusted input surface.

Requirements:

- Validate required fields.
- Validate input formats.
- Enforce reasonable field length limits.
- Sanitize or safely encode untrusted content according to its output context.
- Provide clear validation feedback.
- Prevent accidental duplicate submissions.
- Display loading, success, and failure states.
- Handle network failures gracefully.
- Avoid leaking implementation details through error messages.
- Do not expose sensitive submission details in browser logs.
- Never trust client-side validation alone.
- Enforce authorization and data validation at the backend trust boundary. For any retained Firestore integration, enforce applicable access and schema constraints in Firestore Security Rules.

### Spam and Abuse Protection

For publicly writable forms:

- Consider server-side verification, rate limiting, and bot protection appropriate to the abuse risk. Where Firebase remains in use, consider App Check where applicable.
- Do not treat client-side controls or App Check as complete protection.
- Avoid exposing unrestricted database write operations.
- Restrict form submissions to allowed fields and intended storage locations. For retained Firestore forms, prevent writes to arbitrary fields or collections.
- Limit submitted data to fields required by the application.

---

## Legacy Firebase Integrations

Apply these rules only where the corresponding Firebase service remains in use.

- Never expose Firebase Admin credentials or service-account credentials to client code.
- Never commit service account JSON files, private keys, or secrets.
- Use environment variables where appropriate.
- Do not modify Firebase Security Rules unless the task requires it or the user authorizes the necessary security change.
- Do not assume Firebase Authentication is enabled.
- Do not assume Firebase App Check is configured.
- Do not introduce Cloud Functions unless justified.
- Handle Firebase errors gracefully.
- Avoid unnecessary Firestore reads and writes.
- Unsubscribe from real-time listeners when no longer needed.
- Avoid exposing personal user information unnecessarily.

### Firebase Configuration

- Keep Firebase initialization centralized.
- Avoid creating multiple Firebase app instances unnecessarily.
- Use separate Firebase environments/projects when appropriate.
- Do not hardcode secrets.
- Remember that `VITE_*` environment variables are exposed in the browser bundle.
- Never store privileged credentials in `VITE_*` variables.
- Firebase client configuration is public; security must come from authentication, authorization, and rules rather than hiding client configuration.

### Firestore Security

- Follow least-privilege access.
- Do not deploy permissive development rules to production.
- Require authentication for user-specific operations when applicable.
- Restrict reads and writes to authorized users or intended public operations.
- Validate allowed document fields, types, and sizes.
- Prevent client-controlled privilege escalation.
- Do not permit public enumeration of private customer information.
- Ensure public forms do not expose previously submitted data.
- Review rules for any new collection or document structure.

Do not assume an application is secure because its Firestore collection is not referenced in the interface.

---

## Security

Treat all internet-facing functionality as potentially exposed to untrusted traffic.

Requirements:

- Never commit secrets, tokens, or private keys.
- Never embed privileged API keys in frontend code.
- Use HTTPS for production.
- Do not expose sensitive information in client-side error messages.
- Avoid logging personal or sensitive data.
- Do not trust client-provided authorization claims.
- Validate data at the appropriate trust boundary.
- Avoid unsafe HTML injection.
- Use appropriate security headers when supported by hosting infrastructure.
- Consider Content Security Policy (CSP), `X-Content-Type-Options`, `Referrer-Policy`, and appropriate framing restrictions.
- Do not weaken security settings simply to resolve an implementation error.
- Avoid exposing development-only endpoints or debugging tools in production.
- Review dependencies for known vulnerabilities when appropriate.

### Dependency Security

- Prefer maintained dependencies.
- Avoid adding packages with unnecessary privileges or functionality.
- Do not automatically apply breaking dependency upgrades.
- Do not run destructive audit-fix commands without evaluating their impact.
- Do not introduce external scripts from untrusted sources.

---

## Environment Variables

- Use `.env.example` to document required environment variables.
- Never include real secrets in `.env.example`.
- Do not commit local environment files containing secrets.
- Use Vite's `import.meta.env` conventions for public frontend configuration. Treat all `VITE_*` values as public and keep privileged values in private server-side configuration.
- Ensure deployment environments have required configuration.
- Do not assume development and production values are interchangeable.
- Distinguish public frontend configuration from private server-side secrets.
- Fail clearly when required configuration is missing.

---

## Privacy and Data Handling

- Collect only information necessary for the application.
- Avoid collecting unnecessary personal information.
- Never expose customer-submitted data publicly.
- Limit access to collected information.
- Avoid putting personal data in URLs.
- Avoid logging email addresses, form contents, or sensitive user information unnecessarily.
- Do not add analytics, advertising trackers, or third-party data collection without authorization.
- Respect applicable privacy and consent requirements.
- Provide privacy-related disclosures when data collection requires them.
- Do not invent legal policy language or claim legal compliance without appropriate review.
- Implement appropriate retention and deletion mechanisms when required.

For email signup forms, clearly identify the purpose of data collection and avoid implying marketing consent that was not obtained.

---

## Routing and Navigation

- Ensure internal navigation works correctly.
- Avoid broken links.
- Handle unknown routes gracefully.
- Configure Cloudflare Static Assets routing so prerendered pages resolve to their own HTML. Apply SPA fallback only where needed for valid client-rendered routes, and preserve appropriate behavior for unknown URLs and future `/api/*` routes.
- Ensure refreshes and direct navigation to valid routes work.
- Use appropriate external-link security attributes.
- Avoid unnecessary route libraries for simple single-page applications.

---

## Error Handling

- Handle expected application errors gracefully.
- Provide understandable feedback to users.
- Avoid displaying stack traces or internal implementation details.
- Do not silently swallow important errors.
- Preserve useful development diagnostics.
- Remove or disable unnecessary production debugging output.
- Provide fallback states for failed asynchronous operations.
- Ensure critical calls to action remain understandable if a supporting service fails.

---

## Analytics and Monitoring

Add analytics or monitoring only when required or explicitly authorized.

When implemented:

- Avoid collecting unnecessary personal data.
- Respect applicable consent requirements.
- Track meaningful interactions rather than excessive events.
- Avoid duplicate events.
- Ensure analytics failures do not break core functionality.
- Monitor production errors when monitoring infrastructure is available.
- Consider basic availability and form-submission monitoring for critical landing pages.
- Avoid loading unnecessary analytics libraries.

Do not add tracking scripts without permission.

---

## Deployment

The application must build correctly for production.

Before deployment:

- Ensure `npm run build` succeeds.
- Verify required environment variables.
- Verify asset paths.
- Verify production routing behavior.
- Verify Cloudflare deployment configuration, build output and environment settings.
- Verify configuration and security rules for any affected legacy Firebase or Firestore integration.
- Verify no development-only code or credentials are exposed.
- Check production metadata.
- Verify HTTPS behavior.
- Confirm that the intended deployment target is correct.

### Cloudflare Workers with Static Assets

- Preserve the GitHub-to-Cloudflare Workers Builds workflow. The branch mapping is `dev` for development preview, `staging` for preproduction preview, and `main` for production. Verify the mapping in current build settings before changing deployment configuration.
- Keep the static assets directory in `wrangler.jsonc` aligned with the actual build output. Change build commands only when required.
- Verify direct route loads, HTML caching and security headers. Retain appropriate caching for fingerprinted assets.
- Keep changes scoped to the intended deployment target. Leave production DNS and domain configuration untouched for prerendering work.
- Obtain explicit authorization before deploying or taking an action that triggers a deployment through a connected branch.


## Testing and Quality Assurance

Verify behavior at appropriate levels.

### Functional Testing

- Confirm that navigation works.
- Confirm that interactive controls work.
- Validate form submissions.
- Test invalid input.
- Test loading states.
- Test error handling.
- Verify external links.
- Verify affected backend operations, including any retained Firebase operations.

### Responsive Testing

Test appropriate mobile, tablet, and desktop viewport sizes.

Check for:

- Horizontal scrolling.
- Text clipping.
- Overlapping elements.
- Unusable navigation.
- Layout shifts.
- Oversized images.
- Broken forms.

### Accessibility Testing

Verify:

- Keyboard navigation.
- Visible focus states.
- Labels and accessible names.
- Semantic headings.
- Image alternative text.
- Sufficient color contrast.
- Reduced-motion support where relevant.

### Production Testing

When browser or preview tools are available:

- Test the production build rather than relying exclusively on the development server.
- Check the browser console for errors.
- Check failed network requests.
- Verify page titles and SEO metadata.
- Inspect rendered layout at multiple screen widths.
- Run Lighthouse or equivalent auditing when available.

Do not claim browser testing or deployment verification occurred unless it was actually performed.

---

## Git

- Never force push.
- Never commit directly to main unless explicitly requested.
- Do not discard unrelated working-tree changes.
- Do not run destructive Git commands such as `git reset --hard` or `git clean -fd` unless explicitly requested.
- Do not commit generated build artifacts unless the repository specifically requires them.
- Do not commit secrets or local environment files.
- Review changed files before committing.
- Keep commits focused and descriptive.
- Preserve existing branches and unrelated changes.

---

## Before Changing Code

For non-trivial changes:

1. Inspect the relevant code.
2. Identify existing project conventions.
3. Determine the root cause or implementation approach.
4. Consider security, accessibility, and performance implications.
5. Make the smallest coherent change.
6. Check related call sites and types.
7. Validate the result.

For significant architectural changes, explain the proposed approach and tradeoffs before implementation.

Do not perform broad rewrites without justification.

---

## Definition of Done

Before declaring a coding task complete:

1. Run relevant tests if available.
2. Run:

   ```bash
   npm run build
   ```

3. Run lint and TypeScript checking when available.
4. Fix errors introduced by the changes.
5. Review the final diff for unintended modifications.
6. Verify affected functionality.
7. Check relevant security concerns.
8. Check accessibility and responsive behavior for UI changes.
9. Check SEO metadata for public-facing page changes.
10. Summarize:
    - What changed
    - Files changed
    - Validation performed
    - Anything unresolved

Do not claim that tests, audits, browser checks, or deployment validation passed unless they actually ran.

Do not say a task is complete if the build or relevant tests fail without explicitly reporting the failure.

---

## Production Readiness Principles

A landing page should not be considered production-ready solely because it builds successfully.

Production readiness includes:

- Functional user interactions.
- Secure handling of submitted data.
- Appropriate backend access controls and Firestore Security Rules where applicable.
- Responsive layouts.
- Accessible navigation and forms.
- Correct SEO and social metadata.
- Optimized primary media.
- Correct production environment configuration.
- Reliable hosting and routing behavior.
- No exposed credentials.
- No critical console or runtime errors.

Apply these requirements proportionally to the project's scope.

Do not introduce unnecessary authentication, payment processing, databases, monitoring infrastructure, or external services for a simple static landing page.

The goal is a clean, maintainable, fast, secure, and professional public-facing application without unnecessary engineering complexity.
