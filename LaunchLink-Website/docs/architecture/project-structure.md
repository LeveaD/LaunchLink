# Project Structure

```text
C:\LaunchLink-Website\
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── App.tsx              # Root app + HelmetProvider + MotionConfig
│   │   └── router.tsx           # Route definitions for all 10 pages + 404
│   ├── config/
│   │   └── siteConfig.ts        # Central company info, contact placeholders, social links
│   ├── styles/
│   │   ├── tokens.css           # Phase 2 CSS variables (colours, typography, spacing)
│   │   └── index.css            # Tailwind directives + base styles
│   ├── layouts/
│   │   └── MainLayout.tsx       # Sticky Header + <main> + Footer + ScrollRestoration
│   ├── components/
│   │   ├── ui/                  # Button, Card, Badge, Input, Select, Section
│   │   ├── navigation/          # Header, DesktopNav, MobileDrawer, Footer
│   │   ├── diagrams/            # HeroArchitectureSvg, SolutionsLayerSvg
│   │   └── seo/                 # SeoHead (title, meta, OG, JSON-LD)
│   ├── pages/                   # HomePage, AboutPage, ServicesPage, IndustriesPage,
│   │                            # SolutionsPage, ProductsPage, ApproachPage,
│   │                            # ProjectsPage, InsightsPage, ContactPage, NotFoundPage
│   ├── data/                    # Typed content modules (services, industries, products, etc.)
│   ├── hooks/                   # useReducedMotion, useScrollPosition
│   ├── services/                # enquiryService.ts (form submission)
│   ├── types/                   # TypeScript interfaces
│   └── main.tsx                 # Entry point
├── tests/                       # Vitest + RTL component & routing tests
├── index.html                   # Font preloads & root mount
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

