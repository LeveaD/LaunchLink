# Phase 5 Implementation Roadmap

## Dependency Flow

```mermaid
flowchart LR
  P5_1["5.1 Project Setup & Tokens"] --> P5_2["5.2 Layout, Nav & UI Kit"]
  P5_2 --> P5_3["5.3 Home & Core Pages"]
  P5_3 --> P5_4["5.4 Remaining Pages & Contact"]
  P5_4 --> P5_5["5.5 Motion, SEO, QA & Polish"]
```

## Sequential Implementation Phases
1. **Phase 5.1 — Foundation & Design Tokens**: Initialize Vite + React + TS + Tailwind; configure `tokens.css`, `tailwind.config.ts`, `siteConfig.ts`, and `router.tsx`. *Criteria*: Clean build, zero TS errors.
2. **Phase 5.2 — Global Layout & UI Primitives**: Build `MainLayout`, `Header`, `MobileDrawer`, `Footer`, `Button`, `Card`, `Section`, `StatusBadge`, `SeoHead`. *Criteria*: Responsive nav & accessible focus rings verified.
3. **Phase 5.3 — Core Pages**: Implement `HomePage` (10 sections + Hero SVG), `AboutPage`, `ServicesPage`, `IndustriesPage`, `SolutionsPage`. *Criteria*: Matches Phase 2 wireframes & Phase 3 copy.
4. **Phase 5.4 — Product, Process, Content & Contact Pages**: Implement `ProductsPage`, `ApproachPage` (8-stage), `ProjectsPage`, `InsightsPage`, `ContactPage` (`EnquiryForm` + `enquiryService`), `NotFoundPage`. *Criteria*: Form validation & submission states tested.
5. **Phase 5.5 — Motion, SEO, QA & Performance**: Integrate Motion + lazy GSAP ScrollTrigger, `sitemap.xml`, `robots.txt`, Vitest suite, and Lighthouse audit (>= 90 mobile).

