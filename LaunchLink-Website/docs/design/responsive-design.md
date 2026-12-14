# Responsive Design Strategy

## 1. Breakpoint System
| Tier | Viewport | Grid Columns | Container Padding |
| :--- | :--- | :--- | :--- |
| **Small Mobile** | `< 480px` | 4 cols | `16px` |
| **Mobile** | `480px – 767px` | 4 cols | `16px` |
| **Tablet** | `768px – 1023px` | 8 cols | `24px` |
| **Laptop** | `1024px – 1279px` | 12 cols | `32px` |
| **Standard Desktop** | `1280px – 1535px` | 12 cols | `32px` (max `1280px`) |
| **Large Desktop** | `>= 1536px` | 12 cols | `32px` (max `1280px` centered) |

## 2. Intentional Responsive Adaptations
- **Navigation**: Desktop horizontal bar collapses to a `64px` header + full-height slide-over drawer below `1024px`.
- **Hero Compositions**: Desktop asymmetric 2-column split (Copy Left / Interactive Diagram Right) stacks vertically on mobile with compact `32px`–`36px` H1 and simplified diagram.
- **Sticky-Scroll Sections**: Desktop pinned left-column + scrolling right-column converts to clean vertical cards or tap-to-expand accordions on mobile (`< 1024px`).
- **Touch Targets**: All buttons, nav links, and form inputs maintain a minimum `44x44px` hit area.
- **Animation Simplification**: Heavy scroll-scrubbing and parallax are disabled on touchscreens; replaced with lightweight `opacity` + `12px` reveal transitions.

