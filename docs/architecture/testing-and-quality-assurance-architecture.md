# Testing & Quality Assurance Architecture

- **Unit & Component Tests (Vitest + React Testing Library)**: Test `EnquiryForm` validation/submission states, `StatusBadge` rendering, `MobileDrawer` open/close, and `router.tsx` 10-route resolution + 404 fallback.
- **Accessibility**: Automated `axe-core` checks + manual keyboard-only navigation & screen-reader smoke test.
- **Performance & SEO**: Chrome Lighthouse CI / DevTools audit targeting Mobile Performance >= 90, Accessibility >= 95, SEO >= 95.
- **Responsive**: Manual viewport verification at `375px`, `768px`, `1024px`, and `1440px`.

