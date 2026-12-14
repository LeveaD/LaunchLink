# Technical Architecture Overview

## 1. Architecture Objectives
- **Simplicity & Maintainability**: Static-first React SPA (Single Page Application) with zero custom backend.
- **Low Cost**: 100% free-tier compatible hosting, form handling, and analytics.
- **Performance**: Mobile Lighthouse >= 90, Mobile LCP < 2.5s, Desktop LCP < 2.0s, CLS < 0.05.
- **Strict Separation**: Completely decoupled from the **LaunchLink Main** SaaS application and its backend.

## 2. System Architecture Diagram

```mermaid
flowchart LR
  User["Visitor (Desktop / Mobile)"] --> CDN["Cloudflare Pages CDN (Static SPA)"]
  CDN --> Site["LaunchLink Marketing Website (React + Vite)"]
  Site -->|"Enquiry Form POST"| FormProvider["Managed Form Service (Formspree / Web3Forms)"]
  FormProvider -->|"Email Notification"| Owner["LaunchLink Team Inbox"]
  Site -.->|"Optional Privacy-First"| Analytics["Cloudflare Web Analytics"]
  Site -.->|"Independent System (No Coupling)"| LLMain["LaunchLink Main SaaS App (Separate Repo)"]
```

## 3. System Boundaries & Data Flow
- **Public Marketing Website**: Serves static HTML/JS/CSS bundles for all 10 routes. No user authentication, no database, no sensitive data stored.
- **Enquiry Submission Service**: Handles contact form POSTs externally and forwards to the LaunchLink team inbox.
- **Security Boundary**: Only public site config (company name, tagline, public contact placeholders) lives in frontend code. No private API keys.

