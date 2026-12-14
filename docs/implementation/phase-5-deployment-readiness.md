# Phase 5 Deployment Readiness

## Required Before Public Launch
1. **Contact & Domain Confirmation**: Update `src/config/siteConfig.ts`, `public/robots.txt`, and `public/sitemap.xml` with the official domain, email, phone/WhatsApp, city/address, and social URLs.
2. **Form Endpoint**: Set `VITE_FORM_ENDPOINT` in Cloudflare Pages environment variables (e.g., Web3Forms or Formspree endpoint).
3. **Hosting**: Connect repository to Cloudflare Pages (`npm run build` -> `dist/`).

