# Fuge Marketing Site

Multi‑page static site ready for GitHub + Vercel.

## Pages
- `/index.html` — Homepage (hero + CTAs to Create & Pricing)
- `/pricing.html` — Pricing (Free, Plus, Pro)
- `/how-it-works.html` — Step‑by‑step workflow
- `/faq.html` — Frequently Asked Questions
- `/create.html` — Content Creation Form (hooks to n8n)
- `/contact.html` — Contact (info FIRST, then message form)
- `/dashboard.html` — Not in nav; for logged‑in users behind your app

## Dev
- Update the n8n webhook in `assets/js/main.js`
- Tweak colors in `assets/css/style.css`

## Deploy
1) Push this folder to a new GitHub repo.
2) In Vercel → Add New Project → Import your repo → Framework: Other (Static) → Deploy.
3) Add your custom domain in Vercel (optional).

