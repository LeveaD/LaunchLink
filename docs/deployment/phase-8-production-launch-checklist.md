# Phase 8 — Production Launch Checklist

Before switching from staging to public launch:
- [ ] **Official Domain & DNS**: Connect custom domain in Cloudflare Pages.
- [ ] **Environment Variables**: Set `VITE_SITE_URL`, `VITE_FORM_ENDPOINT`, `VITE_CONTACT_EMAIL` (plus optional phone/WhatsApp/address/social URLs).
- [ ] **Live Enquiry Delivery**: Test `ContactPage` submission end-to-end with `VITE_FORM_ENDPOINT`.
- [ ] **Production SEO**: Update `public/robots.txt` to `Allow: /` and populate `public/sitemap.xml` with the confirmed domain.
- [ ] **Analytics & Legal**: Add privacy-first analytics (if approved) and Privacy/Terms pages if required.
- [ ] **Rollback**: Verify previous working deployment is available in Cloudflare Pages dashboard.

