# Navigation Architecture

## 1. Top-Level Structure
The global header is sticky (`position: sticky; top: 0; z-index: 50`), `72px` tall on desktop (`64px` on mobile), with a translucent backdrop (`rgba(10, 15, 28, 0.85)` + `backdrop-filter: blur(12px)`).

### Primary Navigation Items (6 Core Links + 1 CTA)
1. **Services** (`/services`) — Dropdown/Mega-menu previewing key engineering & business analysis services.
2. **Industries** (`/industries`) — Manufacturing, Distribution, Retail, SMEs, Startups.
3. **Solutions** (`/solutions`) — Operational Digitization, Workflow Management, Automation, Integration.
4. **Products** (`/products`) — LaunchLink Main, TradeFlow, Documents, Investments (with status badges).
5. **Approach** (`/approach`) — Our 8-stage methodology.
6. **Company** (Dropdown) — *About* (`/about`), *Projects* (`/projects`), *Insights* (`/insights`).
7. **Primary CTA**: **"Start a Conversation"** (`/contact`) — High-contrast `#4F46E5` button.

---

## 2. Active-Page & Scroll Behaviour
- **Active Indicator**: `2px` bottom underline in `#4F46E5` (or `#818CF8` on dark) + medium/semibold text weight.
- **Scroll Behaviour**: On scroll down (> 80px), header gains a subtle bottom border (`rgba(255,255,255,0.08)`) and increases background opacity for legibility.
- **No Scroll-Hiding**: Header remains accessible at all times for rapid enterprise navigation.

---

## 3. Mobile Navigation (< 1024px)
- **Trigger**: Clean 2-line hamburger icon (`44x44px` tap target) on the right, paired with the LaunchLink wordmark on the left.
- **Drawer**: Full-height slide-over or top-down sheet (`#0A0F1C` background) with:
  - Accordion-style expandable groups for *Services*, *Products*, and *Company*.
  - Direct links for *Industries*, *Solutions*, and *Approach*.
  - Full-width pinned **"Start a Conversation"** CTA at the bottom of the drawer.

