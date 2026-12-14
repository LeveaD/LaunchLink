# Colour System

## 1. Colour Philosophy
LaunchLink's colour system is engineered for **high contrast, visual restraint, and enterprise authority**. We use a neutral slate foundation paired with a single primary brand accent (Electric Indigo) and a secondary technical accent (Cyan) for data/system highlights.

---

## 2. Core Palette Tokens

### Brand & Accent Colours
| Token | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `brand-primary` | `#4F46E5` | `79, 70, 229` | Primary CTAs, active states, key interactive highlights |
| `brand-primary-hover` | `#4338CA` | `67, 56, 202` | Hover state for primary buttons and links |
| `brand-primary-light` | `#818CF8` | `129, 140, 248` | Primary accent on dark backgrounds (links, icons) |
| `brand-secondary` | `#0F172A` | `15, 23, 42` | Deep Slate; primary dark text and light-mode contrast anchor |
| `accent-cyan` | `#06B6D4` | `6, 182, 212` | Technical diagrams, live system nodes, subtle highlights |

### Dark Theme Surfaces (Enterprise / Hero / Showcase / Footer)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `bg-dark-primary` | `#0A0F1C` | Main dark section canvas |
| `bg-dark-secondary` | `#111827` | Elevated dark sections, alternating dark bands |
| `surface-dark-card` | `#161F33` | Cards, bento tiles, interactive containers on dark |
| `surface-dark-hover` | `#1E293B` | Hover state for dark cards |
| `border-dark-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline structural borders |
| `border-dark-strong` | `rgba(255, 255, 255, 0.16)` | Active/hover card borders |

### Light Theme Surfaces (Business / Services / Insights / Forms)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `bg-light-primary` | `#FFFFFF` | Main light section canvas |
| `bg-light-secondary` | `#F8FAFC` | Alternating light bands, subtle section contrast |
| `surface-light-card` | `#FFFFFF` | Elevated cards on light |
| `surface-light-muted` | `#F1F5F9` | Input backgrounds, secondary tags |
| `border-light-subtle` | `#E2E8F0` | Hairline borders, dividers |
| `border-light-strong` | `#CBD5E1` | Input borders, hover borders |

### Text Colours
| Token | Hex | Contrast (on respective bg) | Usage |
| :--- | :--- | :--- | :--- |
| `text-dark-primary` | `#F8FAFC` | > 16:1 on `#0A0F1C` | Headings and primary copy on dark |
| `text-dark-secondary` | `#94A3B8` | > 6.5:1 on `#0A0F1C` | Descriptions, metadata on dark |
| `text-dark-muted` | `#64748B` | > 4.5:1 on `#0A0F1C` | Captions, placeholders on dark |
| `text-light-primary` | `#0F172A` | > 17:1 on `#FFFFFF` | Headings and primary copy on light |
| `text-light-secondary` | `#475569` | > 7:1 on `#FFFFFF` | Body copy, descriptions on light |
| `text-light-muted` | `#64748B` | > 4.6:1 on `#FFFFFF` | Captions, form hints on light |

### Status Colours (Product Portfolio & Forms)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `status-success` | `#10B981` | Form confirmation, active/verified states |
| `status-warning` | `#F59E0B` | "In Development" product badge (LaunchLink Main, TradeFlow) |
| `status-info` | `#3B82F6` | "Future Direction" / "Concept" product badge |
| `status-error` | `#EF4444` | Form validation errors, failed states |

---

## 3. Gradient Treatments
Gradients are used **subtly** to add depth without visual noise:
- **Hero Ambient Glow**: Radial gradient `radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.15), transparent 60%)`
- **Card Border Highlight**: Linear gradient `linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))`
- **Text Accent Gradient** (sparingly on 1–2 key hero words): `linear-gradient(90deg, #F8FAFC 0%, #818CF8 100%)`

