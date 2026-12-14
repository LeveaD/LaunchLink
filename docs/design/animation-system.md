# Animation & Motion Design System

## 1. Motion Philosophy
Motion at LaunchLink is **engineered, not decorative**. Every animation serves one of three purposes:
1. **Orient**: Show where elements come from or how sections relate.
2. **Explain**: Visualize business-to-technology workflows and system architectures.
3. **Respond**: Provide crisp tactile feedback on user interaction.

---

## 2. Recommended Libraries & Role Assignment

| Library | Role | Rationale |
| :--- | :--- | :--- |
| **Motion for React (`framer-motion`)** | UI transitions, hero text reveals, card hovers, layout/tab animations, page transitions | Declarative React integration, `AnimatePresence`, built-in `useReducedMotion`. |
| **GSAP + ScrollTrigger** | Complex scroll-linked storytelling (Home sticky-scroll, Approach 8-stage timeline, SVG path drawing) | Unmatched timeline precision and scroll-scrubbing performance. |
| **CSS Transitions & Keyframes** | Button states, focus rings, simple hover lifts, subtle ambient grid pulse | Zero JS overhead for high-frequency micro-interactions. |
| **SVG Animations** | System architecture diagrams, workflow connectors, logo mark | Crisp at any resolution, lightweight, controllable via GSAP/Motion. |
| **Lenis** | *Optional* subtle smooth scroll on desktop only | Enhances inertia without hijacking native scroll; disabled on mobile/reduced-motion. |
| **Lottie / Three.js / R3F** | **Deferred / Not Recommended for Phase 3 MVP** | Heavy bundle cost; SVG + Motion/GSAP achieves higher clarity and faster LCP. |

---

## 3. Major Animation Specifications

| ID | Animation | Pages / Components | Trigger | Duration & Easing | Movement | Mobile Behaviour | Reduced-Motion Alternative |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A1** | **Hero Staggered Typography** | Home, All Page Heroes | Page Load | `600ms`, `cubic-bezier(0.16, 1, 0.3, 1)`, `60ms` stagger | `opacity: 0->1`, `y: 20px->0` | Faster (`400ms`), `y: 12px->0` | Instant `opacity: 1` |
| **A2** | **Section Reveal** | All Pages | Scroll (`inView`, `amount: 0.15`) | `500ms`, `easeOut` | `opacity: 0->1`, `y: 24px->0` | Trigger earlier, `y: 12px->0` | Instant `opacity: 1` |
| **A3** | **Sticky-Scroll Storytelling** | Home (Business Improvement), Approach (8 Stages) | ScrollTrigger | Scrubbed `1:1` with scroll | Left text pins; right diagram highlights active stage | Converts to vertical accordion / stepped cards | Static stacked sections |
| **A4** | **SVG Architecture Path Draw** | Home Hero, Solutions, Approach | Scroll / Tab Change | `800ms`, `power2.inOut` | `stroke-dashoffset` draws data-flow lines | Simplified static diagram with fade-in | Static complete SVG |
| **A5** | **Interactive Bento / Service Cards** | Home, Services, Industries | Hover (Desktop) / Tap (Mobile) | `200ms`, `easeOut` | Border glow + `y: -2px` | Tap-to-expand detail; no hover lift | Border colour change only |
| **A6** | **Product Showcase Tab Switch** | Home, Products | Click / Tap | `250ms`, `spring(stiffness: 300, damping: 30)` | Shared `layoutId` pill + content cross-fade | Horizontal scrollable tabs + fade | Instant tab switch |
| **A7** | **Navigation & Drawer** | Global Header | Click / Scroll | `200ms`, `easeOut` | Dropdown fade+scale; Mobile drawer slide-in | Full-height slide-in | Instant show/hide |

