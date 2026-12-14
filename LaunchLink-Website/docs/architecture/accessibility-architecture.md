# Accessibility Architecture (WCAG 2.1 AA)

- **Semantic HTML**: Single `<h1>` per page, `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, `<section aria-labelledby="...">`.
- **Skip Link**: First focusable element (`Skip to main content`), visible on `:focus`.
- **Keyboard & Focus**: `2px solid #4F46E5` focus-visible ring; `Escape` closes mobile drawer and dropdowns; focus trap inside open `MobileDrawer`.
- **Forms**: Explicit `<label htmlFor>`, `aria-invalid`, `aria-describedby` for error messages, `aria-live="polite"` for submission status.
- **Reduced Motion**: `<MotionConfig reducedMotion="user">` + GSAP `matchMedia("(prefers-reduced-motion: reduce)")` bypass.

