# Phase 7 — Environment Configuration

## Public Frontend Variables (`VITE_*`)
All `VITE_*` variables are embedded into the public client bundle. **Never place private API secrets in `VITE_*` variables.**

| Variable | Classification | Required for Staging | Required for Public Launch |
| :--- | :--- | :--- | :--- |
| `VITE_SITE_URL` | Public Config | Optional (leave empty on staging) | **Yes** |
| `VITE_FORM_ENDPOINT` | Public Endpoint URL | Optional (or staging test endpoint) | **Yes** |
| `VITE_CONTACT_EMAIL` | Public Config | Optional | **Yes** |
| `VITE_CONTACT_PHONE` | Public Config | Optional | Optional |
| `VITE_CONTACT_WHATSAPP` | Public Config | Optional | Optional |
| `VITE_CONTACT_ADDRESS` | Public Config | Optional | Optional |
| `VITE_SOCIAL_LINKEDIN` | Public Config | Optional | Optional |
| `VITE_SOCIAL_GITHUB` | Public Config | Optional | Optional |
| `VITE_SOCIAL_X` | Public Config | Optional | Optional |

