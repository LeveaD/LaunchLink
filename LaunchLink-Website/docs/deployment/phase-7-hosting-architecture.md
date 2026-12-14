# Phase 7 — Hosting Architecture

## 1. Selected Hosting Provider
- **Provider**: **Cloudflare Pages** (Free Tier — \$0/month).
- **Justification**: Unlimited bandwidth on free tier, 500 builds/month, global CDN, automatic TLS 1.3 HTTPS, GitHub preview deployments, and native `_headers` support (`public/_headers`).

## 2. Staging & SPA Configuration
- **Build Command**: `npm run build` (`tsc -b && vite build`)
- **Build Output Directory**: `dist`
- **SPA Fallback**: Cloudflare Pages automatically serves `index.html` for unknown paths when no `404.html` file is present in `dist/`, enabling all 10 React Router routes + `*` 404 fallback.
- **Security Headers**: Configured in `public/_headers` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).
- **Staging SEO Protection**: `public/robots.txt` is set to `Disallow: /` and `public/sitemap.xml` is empty until the official production domain is confirmed.

