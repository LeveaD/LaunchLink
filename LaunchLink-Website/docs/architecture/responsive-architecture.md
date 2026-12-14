# Responsive Architecture

## 1. Mobile-First Breakpoints
- Base (`< 480px`): 4-col grid, `16px` padding, `32px–36px` H1.
- `sm` (`>= 480px`): 4-col grid, `16px` padding.
- `md` (`>= 768px`, Tablet): 8-col grid, `24px` padding.
- `lg` (`>= 1024px`, Laptop): 12-col grid, `32px` padding, horizontal DesktopNav replaces MobileDrawer.
- `xl` (`>= 1280px`) & `2xl` (`>= 1536px`): `1280px` centered container.

## 2. Touch & Layout Rules
- Minimum `44x44px` tap targets on all buttons, nav links, and form inputs.
- Fluid typography via CSS `clamp()` for H1/H2.
- Hover-only effects wrapped in `@media (hover: hover)` so touchscreens never get stuck hover states.

