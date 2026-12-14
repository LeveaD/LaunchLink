# Technical Decisions & Risks

## 1. Architecture Decision Register
- **Approved**: 10-page sitemap, Hybrid Enterprise + Minimal design system, `#0A0F1C`/`#FFFFFF`/`#4F46E5` palette, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`, 3 enquiry paths, product statuses.
- **Recommended (Pending Owner Sign-Off)**: React + Vite + TypeScript + Tailwind CSS; Motion + selective GSAP ScrollTrigger; Web3Forms/Formspree free tier; Cloudflare Pages hosting; Vitest + RTL.
- **Open Business Decisions**: Official Email, Phone/WhatsApp, City/Address, Social URLs (including Instagram).

## 2. Risks & Mitigations
- **Free-Tier Form Limits**: Web3Forms (250/mo) / Formspree (50/mo) could cap if traffic spikes -> Mitigated by isolating `enquiryService.ts` so provider can be swapped in 1 file.
- **SPA SEO Indexing**: Client-side React requires proper `<title>`/`<meta>` injection -> Mitigated with `react-helmet-async` + static `sitemap.xml` + `robots.txt`.
- **GSAP Bundle Size**: Could hurt mobile LCP -> Mitigated by dynamically importing GSAP only on `/` and `/approach`.

