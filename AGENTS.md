# YU.MED — Dental Care (Persian / RTL)

Premium Persian dental-clinic landing page rebuilt from the reference design.
React + Vite + Tailwind on the front, a small Express API for appointment requests.

## Run it (Base44 sandbox)

```bash
docker compose -f docker-compose.base44.yml up -d --build
docker compose -f docker-compose.base44.yml logs -f app
```

Everything runs in one `app` container:

- Vite dev server on `0.0.0.0:5173`, published as host port **3000** (the preview entry point).
- Express API on `127.0.0.1:4000`, **not** published — Vite proxies `/api` to it, so the
  browser only ever talks to a single origin (no CORS, same-origin cookies work).

`npm install` runs on container start, then `npm run dev:all` starts both processes with
`concurrently`. Source is bind-mounted, so edits hot-reload; `node_modules` and
`server/data` are named volumes.

## Layout

```
src/components/   Header, Hero, Treatments, Clinic, Team, Contact, BookingModal, ClinicLightbox
src/data/content.js  all Persian copy, nav, treatments, stats, contact details
src/hooks/useMotion.js  in-view reveal, parallax, count-up, scrolled header
server/index.js   POST /api/appointments (+ GET /api/health)
public/images/    generated photography (WebP)
public/fonts/     self-hosted Vazirmatn variable font (arabic / latin / latin-ext subsets)
```

## Appointment requests

`POST /api/appointments` validates name, Iranian mobile (`09xxxxxxxxx`), treatment, a
non-past date and one of the six time slots, then appends the record to
`server/data/appointments.json` (docker volume `appointments`; the repo copy is gitignored)
and returns a `YM-XXXX` reference. The UI shows the request as **pending confirmation** —
it never claims the clinic confirmed it.

## Things worth knowing

- **No external secrets.** Everything (DB-less JSON store) is local, so there is no
  `env_file: /run/base44/app.env` and no `.env` needed.
- **Preview host allowlist.** `vite.config.js` widens `server.allowedHosts` to
  `.${BASE44_SANDBOX_HOST_DOMAIN}` only when `BASE44_PREVIEW_MODE === '1'`; unset, Vite
  keeps its default behaviour. The sandbox id rotates, so the wildcard is required.
- **File watching** uses polling (`usePolling` + `CHOKIDAR_USEPOLLING=1`) because bind
  mounts over the sandbox filesystem don't emit native events reliably.
- **Images** are AI-generated for this project (the reference screenshot is not used as an
  asset). Replacing one is a drop-in swap in `public/images` plus the path in
  `src/data/content.js`.
- **Contact details are placeholders** (phone, address, email, socials) — replace them in
  `src/data/content.js` (`contact`) before going live.
- **Statistics** count up when scrolled into view; the final values live in
  `src/data/content.js` (`stats`).

## Verify

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/          # 200 + Vite dev HTML
curl -s http://localhost:3000/api/health                                 # {"ok":true,...}
curl -s -X POST http://localhost:3000/api/appointments \
  -H 'Content-Type: application/json' \
  -d '{"name":"تست کاربر","phone":"09121234567","treatment":"ارتودنسی","date":"2026-12-20","time":"10:30"}'
```

`npm run build` (inside the container) is the quickest compile check.
