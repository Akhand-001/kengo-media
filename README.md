# Kengo Media by Akhand — Full-Stack Agency Website & Quote Queries Desk

A production-ready agency website and client quote intake system built from the original Kengo Media prototype.

## What's Included

- **Main Website (`/` -> `public/index.html`)**:
  - Opening kinetic intro animation (plays once per session, replayable via header button)
  - Hero with interactive After Effects Canvas Monitor (`AE Fuji`, `AE Motion`, `Studio Rig`) + NLE Timeline
  - Filterable Services (`01–06`) with one-click quote prefill
  - Creative Showcase portfolio with lightbox modal + "Request Similar Scope"
  - Interactive 3-phase Process, Live Chat Preview, FAQ, and Sticky Floating Mini Island
  - **Dual Quote Intake**: Both the Quote Modal and the inline Quote Inquiry Form submit to `POST /api/quotes`
  - **Quote Status Tracker**: Clients can check their `KM-XXXX` Reference ID status anytime
- **Quote Queries Desk (`/admin` -> `public/admin.html`)**:
  - Passcode-protected inbox for all incoming quote requests (`ADMIN_PASSWORD`)
  - Live pipeline KPIs (`New`, `Contacted`, `Proposal Sent`, `Won`)
  - Search, status & budget filtering, internal notes, and status updates
  - One-click **WhatsApp Reply** & **Email Reply** pre-filled with the client's Ref ID & brief
  - **CSV Export** (`/api/quotes/export.csv`) for Excel / Google Sheets
- **Zero-Dependency Backend (`server.py` + SQLite)**:
  - Stores all quote queries in SQLite (`data/kengo_quotes.db`)
  - Optional real-time notifications via **Webhook** (Zapier/Make/n8n/Google Sheets/Discord/Slack), **Telegram Bot**, or **Resend Email**

## Run Locally

```bash
python3 server.py
```

- Main Site: http://127.0.0.1:8080/
- Quote Queries Desk: http://127.0.0.1:8080/admin
- Default local passcode (when `ADMIN_PASSWORD` is not set): `kengo2026`

## Environment Variables

Copy `.env.example` to `.env` and customize before going live:

- `ADMIN_PASSWORD` — Passcode for `/admin`
- `SECRET_KEY` — Signing key for admin session cookies
- `DB_PATH` — Path to SQLite database file
- `WEBHOOK_URL` — Optional webhook URL for instant lead forwarding
- `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` — Optional Telegram alerts on new quote requests
- `RESEND_API_KEY` & `NOTIFY_EMAIL` — Optional email alerts via Resend

## Hosting Options

1. **Netlify (Configured: Functions + Blobs + Forms)**:
   - `netlify.toml`, `package.json`, `lib/quotes-store.ts`, `netlify/functions/*.mts`, and `public/__forms.html` are pre-configured.
   - Quote queries are saved to **Netlify Blobs** (powering `/admin`, `KM-XXXX` status tracking, and CSV export) and mirrored to **Netlify Forms** (`quote-inquiry`).
   - Set `ADMIN_PASSWORD` and `SECRET_KEY` in Netlify Environment Variables (scoped to **Functions**).
   - Deploy via `netlify deploy --prod` (after `npm install`) or connect a GitHub repository in Netlify.
2. **Render (Persistent Python + SQLite)**:
   - Push this folder to GitHub and create a Blueprint on [Render](https://render.com) using `render.yaml` (includes a persistent `/var/data` disk for `kengo_quotes.db` and `python3 server.py`).
3. **Railway / Fly.io / Any Docker Host**:
   - Deploy directly using `Dockerfile` (mount a volume to `/app/data` and set `ADMIN_PASSWORD`).
