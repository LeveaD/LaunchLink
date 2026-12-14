# SEO & Discoverability Architecture

## 1. Per-Page Metadata (`SeoHead.tsx`)
Uses `react-helmet-async` to inject `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph (`og:title`, `og:description`, `og:type`, `og:url`) for all 10 routes, preserving exact Phase 3 titles and descriptions from `docs/content/seo-page-metadata.md`.

## 2. Technical SEO Files (`public/`)
- `robots.txt`: Allow all crawlers, reference `sitemap.xml`.
- `sitemap.xml`: Static XML listing all 10 approved routes with priority (`1.0` for `/`, `0.8` for core pages, `0.6` for `/insights`, `/projects`).

## 3. Structured Data (JSON-LD)
- `Organization` schema on `/` (Name: LaunchLink, URL, Tagline—no fake addresses, ratings, or awards).
- `Service` schema on `/services`.
- `ContactPage` schema on `/contact`.

