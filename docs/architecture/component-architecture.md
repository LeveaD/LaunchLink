# Component Architecture

## 1. Component Hierarchy

```mermaid
flowchart TD
  App["App.tsx"] --> MainLayout["MainLayout.tsx"]
  MainLayout --> Header["Header (DesktopNav + MobileDrawer)"]
  MainLayout --> Main["<main> (Active Page)"]
  MainLayout --> Footer["Footer"]
  Main --> Section["Section (dark | light)"]
  Section --> Heading["SectionHeading (eyebrow, h2, lead)"]
  Section --> Cards["Card / BentoTile / ProductCard"]
  Section --> Forms["EnquiryForm (Input, Select, Button)"]
```

## 2. Core Reusable Components
- **Header / DesktopNav / MobileDrawer**: Sticky `72px` (`64px` mobile) translucent bar, active route underline, focus-trapped mobile drawer with `44x44px` targets.
- **Footer**: 5-column dark `#0A0F1C` grid with `siteConfig` placeholders.
- **Button**: Variants `primary` (`#4F46E5`), `secondary-dark`, `secondary-light`, `ghost`. Supports `as="link"` or `type="button|submit"`.
- **Section**: Props `theme: 'dark' | 'light'`, `id`, `className`. Handles alternating `#0A0F1C` / `#111827` / `#FFFFFF` / `#F8FAFC` backgrounds.
- **Card**: Variants `dark`, `light`, `bento`. `1px` hairline border, `12px` radius, `32px` padding.
- **StatusBadge**: Props `status: 'in-development' | 'future-direction' | 'prototype' | 'completed'`. Maps to Amber, Blue, Cyan, Green.
- **Form Controls (`Input`, `Select`, `Textarea`)**: `48px` min-height, `aria-invalid`, `aria-describedby` for inline error announcements.

