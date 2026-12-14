# Technology Stack

## Final Recommended Stack (Zero-Cost / Open-Source)

| Layer | Choice | Why Needed | Alternatives Considered | Cost |
| :--- | :--- | :--- | :--- | :--- |
| **Framework** | **React 18+ (with TypeScript)** | Component reusability, type safety, ecosystem | Next.js (overkill for static marketing), Vue | Free (OSS) |
| **Build Tool** | **Vite** | Instant HMR, fast production builds, optimal code splitting | Webpack, Parcel | Free (OSS) |
| **Styling** | **Tailwind CSS + CSS Variables** | Rapid utility styling + exact Phase 2 token mapping | CSS Modules, Styled Components | Free (OSS) |
| **Routing** | **React Router v6/v7** | Clean client-side routing for all 10 pages + 404 | TanStack Router | Free (OSS) |
| **UI Motion** | **Motion (`framer-motion`)** | Hero reveals, tabs, page transitions, `useReducedMotion` | React Spring | Free (OSS) |
| **Scroll/SVG** | **GSAP + ScrollTrigger** | Sticky-scroll storytelling & SVG path drawing | Locomotive Scroll | Free (Standard license) |
| **Forms** | **Formspree / Web3Forms** | Managed form endpoint without building a backend | Custom Node/Express backend (unnecessary cost) | Free tier |
| **Hosting** | **Cloudflare Pages** | Unlimited bandwidth on free tier, global CDN, auto-HTTPS | Vercel, Netlify | Free tier |
| **SEO** | **React Helmet Async + Static Sitemap** | Per-page `<title>`, `<meta>`, OG tags, JSON-LD | SSR (not needed for 10 static pages) | Free (OSS) |
| **Testing** | **Vitest + React Testing Library + Lighthouse** | Unit/component tests, accessibility & performance audits | Jest, Cypress | Free (OSS) |

