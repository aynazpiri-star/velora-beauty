# YU.MED — DENTAL CARE

Persian (RTL) landing page for the YU.MED dental clinic: hero carousel, treatments,
clinic story with animated statistics, team strip, contact block, and a working
appointment-request flow backed by a small Express API.

## Stack

- React 18 + Vite 6 + Tailwind CSS 3
- Express 4 API storing appointment requests as JSON (no database required)
- Vazirmatn variable font, self-hosted
- Fully RTL (`<html lang="fa" dir="rtl">`)

## Development

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

The site is served on <http://localhost:3000>. See `AGENTS.md` for the container layout,
verification commands and the sandbox-specific notes.

Without Docker:

```bash
npm install
npm run dev:all      # Vite on :5173 + API on :4000
```

## Content

All copy — navigation, treatments, features, statistics, team, contact details — lives in
`src/data/content.js`. Photography is in `public/images`.
