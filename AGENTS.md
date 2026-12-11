# YU.MED Dental Care

Persian (RTL) marketing site for a premium dental clinic, rebuilt from the supplied
reference design: navy + cream palette, glassmorphism panels, editorial Persian type.

## Stack

- **web** — Vite + React 18, plain CSS in `src/styles/` (no UI framework). Dev server on
  host port 3000.
- **api** — Express (`server/index.js`) exposing `POST /api/appointments`; requests are
  stored as JSON in the `appointments` Docker volume (`/data/appointments.json`).
- Fonts (Vazirmatn, arabic + latin subsets) and imagery live in `public/` and are served
  locally — no runtime CDN dependency.

## Running

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- App: http://localhost:3000
- API health: `curl http://localhost:8000/api/health` (internal); through the dev proxy
  `curl http://localhost:3000/api/health`.
- `npm ci` runs inside each container at startup; `package-lock.json` is committed and
  dependencies live in named volumes (`web_node_modules`, `api_node_modules`).

Vite proxies `/api` to the `api` service, so the browser stays on a single origin
(same-origin cookies/session behaviour, no CORS).

## Notes / quirks

- **RTL composition.** The reference places copy on the left and imagery on the right in
  every section. Grid/flex placement is therefore explicit (`grid-column`,
  `row-reverse`, physical `left`/`right` for the hero photo and dots) rather than relying
  on RTL auto-flow.
- **Jalali calendar.** `src/lib/jalali.js` converts Gregorian ↔ Jalali without a
  dependency; the booking dialog renders a real Persian month grid and disables past days.
- **Persian digits** go through `src/lib/persian.js` (`toPersianDigits`, `faNumber`);
  phone input accepts Persian/Arabic digits and `+98` and is normalised to `09xxxxxxxxx`.
- **Booking is a request, not a confirmation.** The API stores the request and returns a
  tracking code; the UI states that the clinic calls back to confirm.
- **Sandbox flag.** `BASE44_PREVIEW_MODE` is not needed by this app; no shared config is
  overridden for the sandbox. `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` is passed through
  to Vite so the preview proxy host is accepted (Vite ≥ 6.1 appends it to `allowedHosts`).

## Verification

- `curl -s http://localhost:3000/api/health` → `{"ok":true}`
- Booking: fill the dialog (name, mobile, treatment, Jalali date, time slot) → the API
  returns `201` with a `YM-####` code shown on the success screen.
- UI checks are done in the preview browser (hero carousel dots, treatments carousel,
  mobile menu, clinic tour, section anchors).
