# Component System

## 1. Buttons & CTAs
- **Primary Button**: Solid `#4F46E5` background, `#FFFFFF` text, `8px` radius, `12px 24px` padding, `15px` Medium. Hover: `#4338CA` + subtle `shadow-glow`. Active: `scale(0.98)`.
- **Secondary Button (Dark Surface)**: `1px solid rgba(255,255,255,0.2)`, `#F8FAFC` text, transparent background. Hover: `rgba(255,255,255,0.08)` background.
- **Secondary Button (Light Surface)**: `1px solid #CBD5E1`, `#0F172A` text, `#FFFFFF` background. Hover: `#F8FAFC` background, `#94A3B8` border.
- **Ghost / Text Link**: `#4F46E5` (light) or `#818CF8` (dark) with animated right-arrow (`translateX(4px)` on hover).

## 2. Cards & Bento Tiles
- **Enterprise Dark Card**: `#161F33` background, `1px solid rgba(255,255,255,0.08)`, `12px` radius, `32px` padding. Hover: border transitions to `rgba(79, 70, 229, 0.5)`, subtle top-edge highlight.
- **Minimal Light Card**: `#FFFFFF` background, `1px solid #E2E8F0`, `12px` radius, `32px` padding. Hover: `shadow-md`, border `#CBD5E1`.
- **Interactive Service/Solution Card**: Includes a `JetBrains Mono` index (`01`), `24px` icon in a `44x44px` tinted container, title, 2-line summary, and expandable or linked detail trigger.

## 3. Status Badges (Products & Projects)
- **In Development**: Amber-tinted pill (`rgba(245, 158, 11, 0.12)` bg, `#F59E0B` text/dot, `1px solid rgba(245, 158, 11, 0.3)`). Used for *LaunchLink Main* and *TradeFlow*.
- **Future Direction / Concept**: Blue-tinted pill (`rgba(59, 130, 246, 0.12)` bg, `#3B82F6` text/dot). Used for *LaunchLink Documents* and *LaunchLink Investments*.
- **Prototype / Demo**: Cyan-tinted pill (`rgba(6, 182, 212, 0.12)` bg, `#06B6D4` text/dot).

## 4. Form Inputs (Contact & Discovery)
- **Height**: `48px` minimum for touch-friendliness.
- **Surface**: `#F8FAFC` (light) with `1px solid #CBD5E1`, `8px` radius.
- **Focus State**: `2px solid #4F46E5` outline with `0 0 0 4px rgba(79, 70, 229, 0.15)` ring.
- **Error State**: `1px solid #EF4444` border + inline error message below with alert icon.

## 5. Global Footer
- **Surface**: `#0A0F1C` dark canvas with `1px solid rgba(255,255,255,0.08)` top border.
- **Layout**: 5-column grid on desktop (Brand/Positioning + Company + Services + Products + Contact/Social placeholders), collapsing to 2-column / accordion on mobile.
- **Bottom Bar**: Copyright, Privacy/Terms placeholders, and "Business Understanding. Technology Engineering." tagline.

