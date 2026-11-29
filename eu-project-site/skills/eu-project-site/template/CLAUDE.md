# {{PROJECT_NAME}} project website

Static website for the EU-funded project {{PROJECT_NAME}} ({{PROJECT_NUMBER}}).
No build step. The person you are helping is the project manager and is not a developer:
use plain language, explain each step briefly, and do the technical work yourself.

## Layout

- `public/` — the website. This folder, and only this folder, is published.
  - `index.html` — page structure and all English text (`data-i18n` keys).
  - `assets/js/i18n.js` — text in the other languages ({{OTHER_LANGUAGES}}) for the same keys.
  - `assets/js/main.js` — language switch, larger-text button, mobile menu.
  - `assets/css/style.css`, `assets/img/`, `assets/fonts/`, `assets/docs/`.
- `scripts/deploy-hostinger.mjs` — publishes `public/` to Hostinger.
- `START-HERE.txt` — instructions for the user.
- `.hostinger-token` — Hostinger API token (created on first publish, never share or publish it).

## Publishing to Hostinger

When asked to publish, deploy or put the website online:

1. Check Node.js 20 or newer: `node -v`. If missing or older, help the user install the
   LTS version from https://nodejs.org and reopen Claude Code.
2. Token: if `.hostinger-token` does not exist, ask the user for their Hostinger API token
   (hPanel → profile → Account → API) and save it to `.hostinger-token` in this folder with
   no trailing newline. Never print the token back, never put it inside `public/`.
3. List websites: `node scripts/deploy-hostinger.mjs` and show the user the domains.
4. Confirm the exact domain with the user. Deploying overwrites everything on that website
   and cannot be undone, so if the domain may already hold a site they want, stop and ask.
   Ask again every time the domain differs from the one used before.
5. Deploy: `node scripts/deploy-hostinger.mjs <domain>`.
6. Verify: fetch `https://<domain>/` and confirm the page contains "{{PROJECT_NAME}}"; then
   tell the user the address. A new domain may need SSL installed in hPanel (Security → SSL).

Errors: `401 Unauthenticated` means the token is wrong or expired — ask for a new one and
replace the file. A domain missing from the list means another Hostinger account or a
domain not yet attached to the hosting plan. Website Builder-only plans cannot be deployed to.

## Editing content

- Every visible text has a `data-i18n` key. When you add or change text, update the English
  in `public/index.html` and the same key in every language in `public/assets/js/i18n.js`.
  Missing keys fall back to English.
- The `disclaimer` texts are official EU wording. Do not reword them; replace them only
  with official text the user provides.
- {{COORDINATOR_NAME}} is the coordinator and must always be listed first among partners.
- The EU "Co-funded by the European Union" logo must stay in the hero and footer and be at
  least as prominent as any partner logo.
- Brand colours: {{BRAND_COLOURS}}.
- Use only facts from the project's documents. Do not invent figures, dates or quotes.
- Do not publish budget splits per partner or personal phone numbers and personal emails.
- New downloadable documents go in `public/assets/docs/`. Do not put anything in `public/`
  that should not be public.
- After editing, open `public/index.html` in a browser to check before publishing.
