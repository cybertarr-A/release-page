# Frontend Engineering Standards

## Tech Stack & Dependencies
- Use ONLY semantic HTML5, modern CSS (Grid, Flexbox, Custom Properties), and vanilla ES6+ JavaScript.
- Do NOT scaffold React, Next.js, Vue, Tailwind, or any npm/Node.js build pipeline.
- Zero external CSS/JS CDN frameworks. Keep the bundle dependency-free.

## Architecture & File Structure
- Keep concerns strictly separated: `index.html`, `styles.css`, `app.js`, and an `assets/` directory.
- Never use inline `style=""` attributes or inline `onclick=""` handlers in HTML.
- Define all colors, typography scales, and spacing tokens inside `:root` CSS custom properties.

## Performance & Media Handling
- Never embed raw third-party `<iframe>` players (YouTube, Vimeo, Spotify, SoundCloud) on initial page load. Implement a click-to-load facade (static preview + play button that injects the `<iframe>` only on user interaction).
- Every `<img>` must include explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).
- Apply `fetchpriority="high"` to the primary hero cover/poster image and `loading="lazy"` to below-the-fold media.

## Semantics & Accessibility
- Use proper document landmarks: `<header>`, `<main>`, `<section>`, and `<footer>`.
- Structure cast/crew or production credits using a semantic `<dl>` (`<dt>` for role, `<dd>` for name), not nested `<div>` elements.
- Maintain WCAG AA contrast ratios (minimum 4.5:1 for normal text).
- Ensure full keyboard navigability with visible `:focus-visible` states and respect `@media (prefers-reduced-motion: reduce)`.
- Mobile-first responsive design with zero horizontal overflow down to 320px viewport width.

## Metadata & Distribution
- Include complete Open Graph (`og:title`, `og:description`, `og:image`, `og:type`, `og:url`), Twitter Card (`summary_large_image`), and `<link rel="canonical">` tags.
- Include a valid `<script type="application/ld+json">` block matching the release type (`MusicRecording` or `Movie`).

## Workflow Constraint
- Always generate and wait for approval on `implementation_plan.md` before writing or modifying code.
