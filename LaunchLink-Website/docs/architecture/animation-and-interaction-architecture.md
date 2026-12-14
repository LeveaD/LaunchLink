# Animation & Interaction Architecture

## 1. Library Division of Responsibility (No Overlap)
- **Motion (`framer-motion`)**: Hero staggered typography (`600ms`), section reveals (`inView`), tab `layoutId` transitions, mobile drawer slide-in, route cross-fades (`150ms`). Wrapped in `<MotionConfig reducedMotion="user">`.
- **GSAP + ScrollTrigger**: Desktop sticky-scroll storytelling (Home Section 3 & Approach 8-stage timeline) and SVG `stroke-dashoffset` path drawing. Dynamically imported only on pages that use it.
- **CSS Transitions**: Button hover/active (`150ms`), card border/lift (`200ms` behind `@media (hover: hover)`), focus rings.

## 2. Reduced Motion & Mobile Rules
- Under `prefers-reduced-motion: reduce`, GSAP ScrollTrigger pinning/scrubbing is disabled and Motion falls back to instant opacity.
- On mobile (`< 1024px`), sticky-scroll converts to vertical stepped cards/accordions.
- Zero WebGL, zero Three.js, zero Lottie, zero autoplay audio.

