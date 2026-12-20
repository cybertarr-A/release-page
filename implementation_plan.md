# Implementation Plan — Single-Page Release Website

This plan defines the architecture, design tokens, media facade behavior, accessibility approach, metadata schema, CSP deployment headers, and verification checklist for the single-page release website. It treats every rule in [frontend-standards.md](file:///run/media/cyber/058239301945CAE0/Page/release-page/.agents/rules/frontend-standards.md) as a hard constraint and incorporates all four required engineering corrections.

> **Status:** Updated with all four architectural corrections and proceeding to implementation of `index.html`, `styles.css`, `app.js`, `assets/favicon.svg`, and `_headers`. Because the spec block still contained bracketed placeholders, the files use clearly marked, syntactically valid placeholder values (Short Film / `Movie` / `2:3` poster + `16:9` YouTube trailer / `#E2B857` default accent) ready for direct drop-in replacement.

---

## 1. Confirmed Baseline & Placeholders to Replace

| Field | Implemented Value (Baseline) | Action Before Launch |
| --- | --- | --- |
| **Release Type** | Short Film (`video.movie` / `Movie`) | Switch `og:type` and JSON-LD `@type` to `music.song` / `MusicRecording` if publishing a Song. |
| **Title** | `[Release Title]` | Replace with exact title across `<title>`, `<h1>`, OG/Twitter tags, and JSON-LD. |
| **Director / Artist** | `[Director Name]` | Replace with exact creator name across hero, header, metadata, and JSON-LD. |
| **Release Date** | `2026-12-21` | Replace with final `YYYY-MM-DD` date in `<time datetime="...">` and JSON-LD. |
| **Short Description** | `A concise 120–160 character logline describing the release, its tone, and its runtime.` | Replace with final 120–160 character description/logline. |
| **Canonical URL** | `https://example.com/` | Replace with production HTTPS URL in `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and JSON-LD. |
| **Hero Visual (`assets/cover.webp`)** | `2:3` poster (`1000x1500`) | Add exported WebP at `assets/cover.webp` matching declared `width` and `height`. |
| **Media Facade Poster (`assets/preview.webp`)** | `16:9` still (`1280x720`) | Add exported `16:9` WebP at `assets/preview.webp` matching the `16:9` embed frame. |
| **Social Share Image (`assets/og-image.jpg`)** | `1200x630` JPEG (`< 300KB`) | Add exported JPEG at `assets/og-image.jpg` for Open Graph and Twitter Cards. |
| **Primary Media Embed** | YouTube (`https://www.youtube-nocookie.com/embed/YOUTUBE_VIDEO_ID?autoplay=1&rel=0`) | Replace `YOUTUBE_VIDEO_ID` in `index.html` (both `data-embed-url` and fallback link). Update `_headers` `frame-src` if switching provider. |
| **Credits** | Direct `<dt>`/`<dd>` role-name pairs | Replace placeholder credits in `#credits`. |
| **Links** | Streaming & social links list | Replace placeholder platform labels and HTTPS URLs in `#links` and JSON-LD `sameAs`. |
| **Accent Color** | `#E2B857` (hover `#F0CA71`) | Confirmed default dark-minimal accent token. |

---

## 2. Hard Constraints Mapping

Every rule from `.agents/rules/frontend-standards.md` maps directly to a concrete implementation decision:

| Standard Rule | Implementation |
| --- | --- |
| Semantic HTML5, modern CSS, vanilla ES6+ JS only | Plain `index.html`, `styles.css`, and `app.js` using Grid, Flexbox, Custom Properties, and ES6+. |
| No frameworks or Node/npm build pipeline | Zero `package.json`, zero bundler, zero transpiler, zero CSS preprocessors. |
| Zero external CSS/JS CDN frameworks | No CDN stylesheets, icon libraries, analytics, or font CDNs. Minimal inline SVGs (`aria-hidden="true"`) and system font stacks only. |
| Strict file separation | `index.html`, `styles.css`, `app.js`, `assets/`, and `_headers`. |
| No inline `style=""` or `onclick=""` | Zero inline styles, zero inline event handlers, zero executable inline scripts (only `<script type="application/ld+json">`). External script loaded via `<script src="app.js" defer></script>`. |
| Design tokens in `:root` | All colors, typography scales, spacing steps, radii, widths, focus ring, and motion timings declared as CSS custom properties in `:root`. |
| Click-to-load media facade | Initial DOM contains **zero** `<iframe>` elements. Clicking/activating the facade `<button>` validates and mounts the provider `<iframe>` in `app.js`. |
| Explicit `width` & `height` on every `<img>` | `assets/cover.webp` (`width="1000" height="1500"`) and `assets/preview.webp` (`width="1280" height="720"`) match their exact container aspect ratios to eliminate CLS and cropping distortion. |
| `fetchpriority="high"` & `loading="lazy"` | Hero `assets/cover.webp` uses `fetchpriority="high"` (eager). Below-the-fold `assets/preview.webp` uses `loading="lazy" decoding="async"`. |
| Document landmarks | `<header>`, `<main>`, `<section>` (each with `aria-labelledby`), and `<footer>`, plus a skip link (`<a class="skip-link" href="#main">`). |
| Credits as semantic `<dl>` | Direct `<dt>` (role) and `<dd>` (name) children inside `<dl class="credits-list">` — zero nested `<div>` wrappers. |
| WCAG AA contrast (min 4.5:1 normal text) | All foreground/background token pairs verified mathematically at `>= 7.55:1`. |
| Keyboard nav & `:focus-visible` | Global high-contrast `:focus-visible` outline (`3px solid var(--color-accent); outline-offset: 3px;`) on all interactive controls. |
| Reduced motion support | `scroll-behavior: smooth` gated behind `@media (prefers-reduced-motion: no-preference)`; `@media (prefers-reduced-motion: reduce)` collapses transitions and transforms. |
| Mobile-first, zero overflow down to 320px | Base CSS targets `320px` first with `clamp()`, `min-width: 0`, `overflow-wrap: break-word`, and fluid grids. |
| Complete OG, Twitter, canonical tags | Full `<meta property="og:*">` (`assets/og-image.jpg` JPEG `1200x630`), `<meta name="twitter:*">` (`summary_large_image`), and `<link rel="canonical">`. |
| Valid JSON-LD (`MusicRecording` or `Movie`) | Valid `<script type="application/ld+json">` matching the release type (`Movie` implemented; `MusicRecording` template retained in Section 7). |

---

## 3. File & Directory Structure

```text
release-page/
├── .agents/
│   └── rules/
│       └── frontend-standards.md   # Existing rule source (unchanged)
├── implementation_plan.md          # Updated architectural plan
├── index.html                      # Semantic HTML5 markup, metadata, JSON-LD, favicon link
├── styles.css                      # :root tokens, mobile-first layout, states, reduced-motion
├── app.js                          # Click-to-load facade controller & timer-free CTA focus handoff
├── _headers                        # Cloudflare Pages / Netlify CSP & security headers
└── assets/
    ├── favicon.svg                 # Minimal geometric SVG favicon (#E2B857 on #0C0C0E)
    ├── cover.webp                  # Required before launch: 2:3 poster (1000x1500, fetchpriority="high")
    ├── preview.webp                # Required before launch: 16:9 trailer still (1280x720, loading="lazy")
    └── og-image.jpg                # Required before launch: 1200x630 JPEG (< 300KB) for OG/Twitter
```

**Correction Applied — Dedicated Aspect-Ratio & Social Assets:**
- `assets/og-image.jpg` (`1200x630`, JPEG, `< 300KB`) is used exclusively for `og:image` and `twitter:image` so scrapers (WhatsApp, iMessage, X) do not reject `.webp` or crop `1:1`/`2:3` hero artwork.
- `assets/preview.webp` (`1280x720`, `16:9`) is required whenever the primary embed is `16:9` (YouTube or Vimeo). `assets/cover.webp` is **never** stretched or cropped into a mismatched `16:9` facade container. Only reuse `assets/cover.webp` if the selected embed container matches its native aspect ratio.
- `assets/favicon.svg` eliminates `/favicon.ico` 404 requests with a crisp inline-free geometric icon matching `--color-accent`.

---

## 4. Visual Direction & `:root` Design Tokens

### Dark Minimal / High-Contrast Editorial (Accent `#E2B857`)

| Foreground / Background Pair | Ratio | Status |
| --- | --- | --- |
| Primary text `#F4F3EF` on `--color-bg` `#0C0C0E` | `17.60:1` | Pass (AAA) |
| Primary text `#F4F3EF` on `--color-surface` `#151519` | `16.40:1` | Pass (AAA) |
| Muted text `#A6A6B0` on `--color-bg` `#0C0C0E` | `8.10:1` | Pass (AAA) |
| Muted text `#A6A6B0` on `--color-surface` `#151519` | `7.55:1` | Pass (AAA) |
| Accent `#E2B857` on `--color-bg` `#0C0C0E` | `10.45:1` | Pass (AAA) |
| Accent `#E2B857` on `--color-surface` `#151519` | `9.74:1` | Pass (AAA) |
| Button text `#0C0C0E` on `--color-accent` `#E2B857` | `10.45:1` | Pass (AAA) |
| Button hover text `#0C0C0E` on `--color-accent-hover` `#F0CA71` | `12.46:1` | Pass (AAA) |

All colors, typography stacks/sizes/weights/tracking, spacing steps, radii, container width, focus outline, and motion timings live in `:root` in `styles.css`.

---

## 5. Page Structure, Semantics & Responsive Layout

```text
<a href="#main" class="skip-link">Skip to content</a>

<header class="site-header">
  └── Creator wordmark anchor + compact nav (Media, Credits, Links)
</header>

<main id="main">
  ├── <section id="hero" aria-labelledby="hero-title">
  │     ├── <figure class="hero__media"> -> <img src="assets/cover.webp" width="1000" height="1500" fetchpriority="high" alt="...">
  │     └── <div class="hero__content">
  │           eyebrow, <h1 id="hero-title">, creator line, <time datetime="...">, logline,
  │           <a href="#media" class="btn btn--primary" data-action="jump-to-media">Watch Trailer</a>
  │
  ├── <section id="media" aria-labelledby="media-heading">
  │     ├── <h2 id="media-heading">Official Trailer</h2>
  │     ├── <div class="media-facade media-facade--16x9" data-provider="youtube" data-embed-url="..." data-embed-title="...">
  │     │     ├── <img src="assets/preview.webp" width="1280" height="720" loading="lazy" decoding="async" alt="...">
  │     │     └── <button type="button" class="media-facade__trigger" aria-label="Load and play official trailer on YouTube">
  │     │           inline SVG play icon + visible action label + provider text
  │     └── <div class="media-meta">
  │           <p class="media-facade__status" aria-live="polite"></p>
  │           direct external fallback link (works without JS)
  │
  ├── <section id="credits" aria-labelledby="credits-heading">
  │     ├── <h2 id="credits-heading">Credits</h2>
  │     └── <dl class="credits-list"> <!-- direct <dt>/<dd> children only; zero <div> wrappers -->
  │
  └── <section id="links" aria-labelledby="links-heading">
        ├── <h2 id="links-heading">Watch &amp; Follow</h2>
        └── <ul class="links-grid">
</main>

<footer class="site-footer">
  └── Copyright notice + "Back to top" anchor
</footer>
```

### Aspect-Ratio Integrity Rules
- Hero `assets/cover.webp` (`2:3`, `1000x1500`) renders inside a `2:3` container (`width: 100%; height: auto; aspect-ratio: 2 / 3;`).
- Media facade `assets/preview.webp` (`16:9`, `1280x720`) renders inside `.media-facade--16x9` (`aspect-ratio: 16 / 9;`), matching its exact native proportions.
- If switching to a non-16:9 audio embed (Spotify/SoundCloud/Bandcamp), replace `.media-facade--16x9` with a matching aspect/height modifier class and use an appropriately proportioned poster (reusing `assets/cover.webp` only if the embed frame matches its native aspect ratio).

---

## 6. Click-to-Load Facade & Focus/Scroll Behavior (`app.js`)

**Corrections Applied:**
- **Zero scroll-settle timers:** Removed all `setTimeout()` / scroll-settle logic. The hero CTA is a native `<a href="#media" class="btn btn--primary" data-action="jump-to-media">`. CSS enables `scroll-behavior: smooth` exclusively inside `@media (prefers-reduced-motion: no-preference)`. On click, JS does **not** intercept navigation — it simply calls `focus({ preventScroll: true })` on the facade `<button>` (or mounted `<iframe>` if already loaded).
- **No `tabindex="-1"` on injected `<iframe>`:** `mountFacade()` creates the `<iframe>` cleanly without `tabindex="-1"`, announces `"Embedded [Provider] player loaded."` via the `aria-live="polite"` status node, replaces the preview/button via `replaceChildren(iframe)`, and calls `iframe.focus()` once mounted.

### Allowlisted Embed Hosts
- `youtube`: `www.youtube-nocookie.com`
- `vimeo`: `player.vimeo.com`
- `spotify`: `open.spotify.com`
- `soundcloud`: `w.soundcloud.com`
- `bandcamp`: `bandcamp.com`

---

## 7. Metadata, Favicon, JSON-LD & Deployment CSP

### `<head>` Requirements (`index.html`)
- `<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">`
- `<link rel="canonical" href="https://example.com/">`
- Open Graph: `og:title`, `og:description`, `og:type` (`video.movie` or `music.song`), `og:url`, `og:image` (`https://example.com/assets/og-image.jpg`), `og:image:type` (`image/jpeg`), `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt`
- Twitter Card: `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image` (`https://example.com/assets/og-image.jpg`), `twitter:image:alt`
- Valid `<script type="application/ld+json">` block:
  - Implemented default: `Movie` schema (`name`, `director`, `dateCreated`, `duration`, `image`, `url`, `description`, `sameAs`).
  - Alternate for Song releases: `MusicRecording` schema (`name`, `byArtist`, `datePublished`, `duration`, `image`, `url`, `sameAs`).

### Deployment CSP (`_headers`)
Configured for Cloudflare Pages / Netlify with strict allowlisting for only the selected embed provider (`https://www.youtube-nocookie.com`):
- `default-src 'self'`
- `script-src 'self'` (JSON-LD data blocks remain allowed without `'unsafe-inline'`)
- `style-src 'self'`
- `img-src 'self'`
- `font-src 'self'`
- `connect-src 'self'`
- `frame-src https://www.youtube-nocookie.com` (swap host when switching to Vimeo, Spotify, SoundCloud, or Bandcamp)
- `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `form-action 'self'`, `upgrade-insecure-requests`
- Plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

---

## 8. Implementation Steps

1. Update `implementation_plan.md` with all four engineering corrections *(done)*.
2. Create `assets/favicon.svg` (minimal geometric emblem matching `#E2B857` / `#0C0C0E`).
3. Create `_headers` with strict CSP `frame-src` and security headers.
4. Create `index.html` with complete OG/Twitter (`og-image.jpg`), favicon, canonical, `Movie` JSON-LD, semantic landmarks, `2:3` hero (`assets/cover.webp`), `16:9` click-to-load facade (`assets/preview.webp`), direct `<dt>`/`<dd>` `<dl>` credits, links grid, and footer.
5. Create `styles.css` with `:root` tokens, `prefers-reduced-motion`-gated smooth scrolling, mobile-first layout (`320px+`), aspect-ratio-locked artwork/facade frames, `:focus-visible` states, and reduced-motion rules.
6. Create `app.js` with allowlisted host validation, clean `<iframe>` mounting (no `tabindex="-1"`), `aria-live="polite"` updates, and timer-free native-anchor CTA focus handoff.
7. Run static standards audit and document the three remaining binary image assets to supply before launch.

---

## 9. Verification Checklist

- **Standards Audit:** Zero `style=""`, zero `onclick=""`, zero external CSS/JS CDN URLs, zero `<iframe>` in initial `index.html`, zero `<div>` inside `<dl>`, zero `setTimeout` calls, zero `tabindex="-1"` on injected `<iframe>`.
- **Media & Aspect Ratios:** Verify `assets/cover.webp` (`1000x1500`, `2:3`, `fetchpriority="high"`), `assets/preview.webp` (`1280x720`, `16:9`, `loading="lazy"`), `assets/og-image.jpg` (`1200x630`, JPEG, `< 300KB`), and `assets/favicon.svg` are referenced properly without aspect-ratio mismatch.
- **Click-to-Load Facade:** Confirm **0** third-party requests on initial load; verify user activation injects one valid `<iframe>` with `title`, updates `aria-live`, and focuses the `<iframe>`.
- **Accessibility & Contrast:** Verify WCAG AA (`>= 4.5:1`), logical Tab order, visible `:focus-visible` outlines, skip link, and `prefers-reduced-motion` behavior.
- **Responsive Overflow:** Verify zero horizontal overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px`.
- **Metadata & Headers:** Confirm valid JSON-LD parsing, complete OG/Twitter/canonical tags, and `_headers` CSP syntax allowlisting only the selected embed domain.
