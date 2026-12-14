# Accessibility Guidelines (WCAG 2.1 AA Target)

## 1. Semantic Structure & Landmarks
- Single `<h1>` per page; logical heading hierarchy (`H1 -> H2 -> H3`) without skipping levels.
- Proper HTML5 landmarks: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`.
- Skip-to-content link (`#main-content`) visible on keyboard focus.

## 2. Colour Contrast & Visual Clarity
- All body text meets **>= 4.5:1** contrast ratio; large headings meet **>= 3:1** (most LaunchLink pairings exceed 7:1).
- Status badges (*In Development*, *Future Direction*) pair colour with explicit text labels—never colour alone.

## 3. Keyboard & Focus Management
- Full keyboard operability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` for dropdowns/drawers).
- Visible `2px solid #4F46E5` focus-visible ring on all interactive elements.
- Focus trapping inside the mobile navigation drawer when open.

## 4. Motion & Screen Readers
- Global `prefers-reduced-motion: reduce` support: disables GSAP scroll-scrubbing, parallax, and transform animations, falling back to instant state changes or subtle opacity fades.
- Meaningful `alt` text for all diagrams/mockups; `aria-hidden="true"` on purely decorative grid lines or ambient glows.

