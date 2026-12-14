# Performance Guidelines

## 1. Core Web Vitals Targets (Mobile & Desktop)
- **LCP (Largest Contentful Paint)**: `< 2.0s` (Desktop), `< 2.5s` (Mobile)
- **INP (Interaction to Next Paint)**: `< 100ms`
- **CLS (Cumulative Layout Shift)**: `< 0.05`
- **Lighthouse Performance Score**: `>= 90` on Mobile, `>= 95` on Desktop

## 2. Engineering & Asset Rules
- **No Heavy 3D / Video in Hero**: Use lightweight inline SVGs + CSS/Motion for instant first paint.
- **Font Loading**: Self-host or preload `Plus Jakarta Sans` and `Inter` with `font-display: swap` to prevent invisible text (FOIT).
- **Code Splitting & Lazy Loading**: Route-based code splitting for all 10 pages; lazy-load below-the-fold diagrams and GSAP ScrollTrigger only on pages that use it.
- **Image Optimization**: Use WebP/AVIF formats with explicit `width` and `height` attributes to prevent CLS.
- **GPU-Only Animations**: Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, or `box-shadow` continuously.
- **Progressive Enhancement**: All core content and navigation must remain 100% readable and functional if JavaScript animations fail or are disabled.

