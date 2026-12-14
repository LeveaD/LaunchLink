# Enquiry & Form Architecture

## 1. Enquiry Submission Flow

```mermaid
sequenceDiagram
  participant V as Visitor
  participant F as EnquiryForm (React)
  participant P as Formspree / Web3Forms
  participant I as LaunchLink Inbox
  V->>F: Selects Enquiry Path & Fills Fields
  F->>F: Client-Side Validation (onBlur / onSubmit)
  F->>P: HTTPS POST (JSON + Honeypot Check)
  P-->>F: 200 OK / Error
  F-->>V: Confirmation Card / Inline Error
  P->>I: Email Notification
```

## 2. Form Schema (Preserving Phase 3)
- **Enquiry Path**: `business-problem` | `software-development` | `startup-product` | `general`
- **Required**: `name`, `businessEmail`, `description`
- **Optional**: `businessName`, `businessType`, `assistanceType`
- **Spam Prevention**: Hidden honeypot field + provider-side rate limiting.

## 3. Provider Evaluation & Recommendation
- **Formspree (Free Tier: 50 submissions/month)** or **Web3Forms (Free Tier: 250 submissions/month)**: Zero backend required, no secrets in frontend (uses public form ID/access key).
- **Recommendation**: **Web3Forms** or **Formspree** free tier for Phase 5 launch; upgradeable later without changing form UI.
- **Unconfirmed Contact Details**: Stored in `src/config/siteConfig.ts` as clearly marked placeholders until business owner confirms.

