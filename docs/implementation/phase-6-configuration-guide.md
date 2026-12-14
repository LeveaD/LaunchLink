# Phase 6 Configuration Guide (Before Public Launch)

Set the following environment variables in **Cloudflare Pages** (Settings -> Environment Variables) before switching from staging to public launch:

| Variable | Purpose | Required for Public Launch |
| :--- | :--- | :--- |
| `VITE_SITE_URL` | Official production URL (e.g. `https://launchlink.in`) | Yes |
| `VITE_FORM_ENDPOINT` | Managed form endpoint (Web3Forms / Formspree) | Yes |
| `VITE_CONTACT_EMAIL` | Official business email | Yes |
| `VITE_CONTACT_WHATSAPP` | Official WhatsApp number | Optional |
| `VITE_CONTACT_PHONE` | Official phone number | Optional |
| `VITE_CONTACT_ADDRESS` | Official city/office address | Optional |
| `VITE_SOCIAL_LINKEDIN` | LinkedIn company URL | Optional |
| `VITE_SOCIAL_GITHUB` | GitHub organization URL | Optional |
| `VITE_SOCIAL_X` | X (Twitter) URL | Optional |

Once `VITE_SITE_URL` is confirmed, update `public/robots.txt` to `Allow: /` and populate `public/sitemap.xml` with the confirmed production domain.

