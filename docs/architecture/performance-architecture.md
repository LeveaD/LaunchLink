# Performance Architecture

## 1. Targets (Phase 2)
- Mobile Lighthouse Performance: `>= 90`
- Mobile LCP: `< 2.5s` | Desktop LCP: `< 2.0s`
- CLS: `< 0.05`

## 2. Engineering Controls
- **Route-Based Code Splitting**: `React.lazy()` on all 10 pages so initial bundle only loads Home.
- **Dynamic GSAP Import**: Load GSAP + ScrollTrigger asynchronously only on `/` and `/approach`.
- **Font Optimization**: Preload `Plus Jakarta Sans` & `Inter` WOFF2 with `font-display: swap`.
- **Media**: Inline SVGs for diagrams; WebP/AVIF with explicit `width`/`height` for any raster images.
- **Measurement**: Audited via Chrome DevTools Lighthouse (Mobile throttling) before Phase 5 sign-off.

