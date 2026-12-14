# Hosting & Deployment Architecture

## 1. Platform Comparison & Recommendation
- **Cloudflare Pages (Recommended)**: Free tier with **unlimited bandwidth**, 500 builds/month, global CDN, automatic HTTPS, GitHub preview deployments.
- **Alternatives**: Vercel / Netlify (free tiers have 100GB/month bandwidth caps).

## 2. Deployment Workflow

```mermaid
flowchart LR
  Dev["Local Dev (npm run dev)"] -->|"Push to feature branch"| PR["GitHub Pull Request"]
  PR -->|"Auto-build"| Preview["Cloudflare Preview URL"]
  Preview -->|"Merge to main"| Prod["Cloudflare Pages Production"]
```

- **SPA Fallback**: Cloudflare Pages automatically serves `index.html` for unknown paths when no `404.html` overrides it, enabling clean client-side routing.
- **Rollback**: 1-click instant rollback to any previous deployment in Cloudflare Pages dashboard.

