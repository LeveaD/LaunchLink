# Design System Implementation

## 1. CSS Variables (`src/styles/tokens.css`)
Exact Phase 2 tokens mapped to CSS custom properties:
- `--bg-dark-primary: #0A0F1C;`
- `--bg-dark-secondary: #111827;`
- `--surface-dark-card: #161F33;`
- `--bg-light-primary: #FFFFFF;`
- `--bg-light-secondary: #F8FAFC;`
- `--brand-primary: #4F46E5;`
- `--brand-primary-hover: #4338CA;`
- `--accent-cyan: #06B6D4;`
- `--text-dark-primary: #F8FAFC;`
- `--text-light-primary: #0F172A;`

## 2. Tailwind Integration (`tailwind.config.ts`)
- Extend `theme.colors` to reference the CSS variables (`bg-dark-primary: 'var(--bg-dark-primary)'`, etc.).
- Configure `fontFamily`:
  - `display`: `['Plus Jakarta Sans', 'sans-serif']`
  - `sans`: `['Inter', 'sans-serif']`
  - `mono`: `['JetBrains Mono', 'monospace']`
- Container max-width: `1280px` (`max-w-7xl`), reading width `768px` (`max-w-3xl`).

