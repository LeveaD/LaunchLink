# Typography System

## 1. Font Stack
- **Display & Headings**: `Plus Jakarta Sans` (Weights: 600, 700, 800) — Geometric, modern, confident.
- **Body & UI**: `Inter` (Weights: 400, 500, 600) — Exceptional legibility at all sizes, clean tabular numerals.
- **Technical / Metadata**: `JetBrains Mono` (Weights: 400, 500) — Used for section indices (`01 /`), status badges (`IN DEVELOPMENT`), and architecture labels.

Fallback stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.

---

## 2. Type Scale & Responsive Scaling

| Role | Desktop Size | Mobile Size | Line Height | Letter Spacing | Weight | Font |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (H1)** | `64px` (`4rem`) | `36px` (`2.25rem`) | `1.08` | `-0.03em` | `700` | Plus Jakarta Sans |
| **Page Title (H1)** | `52px` (`3.25rem`) | `32px` (`2rem`) | `1.12` | `-0.025em` | `700` | Plus Jakarta Sans |
| **Section Heading (H2)** | `40px` (`2.5rem`) | `28px` (`1.75rem`) | `1.18` | `-0.02em` | `600` | Plus Jakarta Sans |
| **Subsection (H3)** | `28px` (`1.75rem`) | `22px` (`1.375rem`) | `1.25` | `-0.015em` | `600` | Plus Jakarta Sans |
| **Card Title (H4)** | `20px` (`1.25rem`) | `18px` (`1.125rem`) | `1.35` | `-0.01em` | `600` | Plus Jakarta Sans |
| **Body Large (Lead)** | `20px` (`1.25rem`) | `18px` (`1.125rem`) | `1.55` | `0` | `400` | Inter |
| **Body Standard** | `16px` (`1rem`) | `16px` (`1rem`) | `1.6` | `0` | `400` | Inter |
| **Body Small** | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `1.5` | `0` | `400` | Inter |
| **Eyebrow / Mono** | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `1.4` | `+0.08em` | `500` | JetBrains Mono (Uppercase) |

---

## 3. Typographic Rules
1. **Optimal Line Length**: Body copy is constrained to `60–75ch` (`max-w-prose` / `680px`) to prevent eye fatigue.
2. **Fluid Scaling**: Use CSS `clamp()` for H1/H2 headings so typography scales smoothly between `375px` and `1280px` viewports without awkward breakpoint jumps.
3. **Tabular Numerals**: Enable `font-variant-numeric: tabular-nums` on step numbers, timelines, and any technical data.

