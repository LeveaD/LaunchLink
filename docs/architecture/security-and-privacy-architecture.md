# Security & Privacy Architecture

- **HTTPS**: Enforced automatically via Cloudflare Pages (TLS 1.3).
- **Zero Secrets in Frontend**: Only public `VITE_FORM_ENDPOINT_ID` and `siteConfig.ts` public values exist in the bundle.
- **No Authentication / No Database**: Marketing site stores zero PII; enquiry data goes directly to the managed form provider.
- **CSP & Headers**: Configure `_headers` in `public/` with `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
- **Privacy**: Clear form privacy reassurance; no invasive tracking cookies.

