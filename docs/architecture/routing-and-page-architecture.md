# Routing & Page Architecture

## 1. Routing Diagram

```mermaid
flowchart TD
  Root["/ (HomePage)"] --> About["/about"]
  Root --> Services["/services"]
  Root --> Industries["/industries"]
  Root --> Solutions["/solutions"]
  Root --> Products["/products"]
  Root --> Approach["/approach"]
  Root --> Projects["/projects"]
  Root --> Insights["/insights"]
  Root --> Contact["/contact"]
  Root --> NotFound["* (404 NotFoundPage)"]
```

## 2. Route-to-Page Mapping
All 10 approved routes use `MainLayout` (Sticky Header + `<main id="main-content">` + Footer) and lazy-loaded page components via `React.lazy()` + `Suspense`:
- `/` -> `HomePage`
- `/about` -> `AboutPage`
- `/services` -> `ServicesPage`
- `/industries` -> `IndustriesPage`
- `/solutions` -> `SolutionsPage`
- `/products` -> `ProductsPage`
- `/approach` -> `ApproachPage`
- `/projects` -> `ProjectsPage`
- `/insights` -> `InsightsPage`
- `/contact` -> `ContactPage`
- `*` -> `NotFoundPage` (clean 404 with link back to `/` and `/contact`)

## 3. Navigation & Scroll Behaviour
- **Scroll Restoration**: Automatic scroll-to-top on route change.
- **Direct URL / Refresh**: Cloudflare Pages serves `index.html` for all SPA routes so direct URLs and browser refreshes never 404.

