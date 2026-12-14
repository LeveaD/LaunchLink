# Interaction Specification

## 1. Global Loading Experience
- **Initial Load**: Minimal, fast brand mark pulse (`#4F46E5` node) only if hydration/assets exceed `250ms`. Never block the user with an artificial multi-second splash screen.
- **Page Transitions**: Subtle `150ms`–`200ms` cross-fade + `8px` vertical settle (`opacity: 0 -> 1`, `y: 8 -> 0`) on route change.

## 2. Micro-Interactions & States
- **Buttons**: `150ms cubic-bezier(0.2, 0.8, 0.2, 1)` for background/border/shadow transitions; `scale(0.98)` on `:active`.
- **Cards**: `200ms` border-color and subtle `translateY(-2px)` lift on desktop hover. Disabled on touch devices (`@media (hover: hover)`).
- **Dropdowns / Mega-Menus**: `180ms` fade + `scale(0.98 -> 1)` from `transform-origin: top`. Closes on `Escape`, outside click, or route change.
- **Focus States**: Universal `2px solid #4F46E5` focus-visible ring with `2px` offset for keyboard navigation.

## 3. Form & Discovery Interactions (Contact Page)
- **Multi-Step or Categorized Enquiry**: Users can toggle between *General Business Enquiry* and *Business Problem Discovery*.
- **Validation**: Real-time validation on `blur`, clear inline error messages, and disabled submit state with spinner during submission.
- **Confirmation State**: Smoothly replaces the form with a clear confirmation card summarizing next steps (no page reload).

