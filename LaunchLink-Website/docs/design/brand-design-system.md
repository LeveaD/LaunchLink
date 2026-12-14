# Brand Design System

## 1. Brand Identity Overview
- **Company Name**: LaunchLink
- **Positioning**: "Business Understanding. Technology Engineering."
- **Visual Direction**: Hybrid — Enterprise + Modern Minimal.

## 2. Logo & Mark Usage (Specification)
- **Primary Wordmark**: Geometric sans-serif (`Plus Jakarta Sans`, Bold, tight tracking `-0.03em`), paired with a minimal geometric link/node icon representing business-to-technology connection.
- **Clear Space**: Minimum clear space around the logo equal to the cap-height of the "L" in LaunchLink.
- **Minimum Size**: 120px width on desktop, 100px width on mobile.
- **Polarity**:
  - *On Dark Surfaces*: Pure White (`#FFFFFF`) wordmark with Electric Indigo (`#4F46E5`) or Cyan (`#06B6D4`) node accent.
  - *On Light Surfaces*: Deep Slate (`#0F172A`) wordmark with Electric Indigo (`#4F46E5`) node accent.

## 3. Spacing & Layout Grid
We use a **4px / 8px spatial scale** to maintain mathematical consistency across all 10 pages.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` | `4px` | Tight icon-to-label gaps |
| `space-2` | `8px` | Inline element spacing, badge padding |
| `space-3` | `12px` | Compact list items, input padding |
| `space-4` | `16px` | Standard element gap, mobile container padding |
| `space-6` | `24px` | Card internal padding (compact), grid gutters |
| `space-8` | `32px` | Card internal padding (standard), subsection gap |
| `space-12` | `48px` | Between major content blocks |
| `space-16` | `64px` | Section padding (mobile) |
| `space-24` | `96px` | Section padding (tablet) |
| `space-32` | `128px` | Section padding (desktop) |

### Container & Grid
- **Max Container Width**: `1280px` (`max-w-7xl`), centered with `24px`–`32px` horizontal padding on desktop, `16px` on mobile.
- **Reading Container Width**: `768px` (`max-w-3xl`) for Insights articles and long-form narrative.
- **Desktop Grid**: 12 columns, `24px` (`gap-6`) gutter.
- **Tablet Grid**: 8 columns, `20px` gutter.
- **Mobile Grid**: 4 columns, `16px` gutter.

## 4. Elevation, Borders & Radius
- **Border Radius**:
  - `radius-sm`: `4px` (badges, tags, code blocks)
  - `radius-md`: `8px` (buttons, inputs, small cards)
  - `radius-lg`: `12px` (standard cards, bento tiles)
  - `radius-xl`: `16px` (featured showcase containers, modals)
  - `radius-full`: `9999px` (pills, status dots)
- **Borders**: Crisp `1px solid` hairline borders are preferred over heavy drop shadows.
- **Shadows** (used sparingly on light-mode elevated surfaces and dropdowns):
  - `shadow-sm`: `0 1px 2px 0 rgba(15, 23, 42, 0.05)`
  - `shadow-md`: `0 4px 12px -2px rgba(15, 23, 42, 0.08)`
  - `shadow-lg`: `0 12px 24px -4px rgba(15, 23, 42, 0.12)`
  - `shadow-glow`: `0 0 24px -4px rgba(79, 70, 229, 0.25)` (dark-mode primary CTA/focus glow)

## 5. Iconography & Visual Assets
- **Icon Style**: Crisp `1.5px` stroke-weight geometric line icons (e.g., Lucide Icons).
- **Technical Diagrams**: Custom SVGs using `1.5px` strokes, `JetBrains Mono` labels, and brand accent highlights.
- **Photography**: Avoid generic stock photos. Use abstract architectural/grid textures, clean UI mockups, and interactive system diagrams.

