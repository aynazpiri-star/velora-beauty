# VELORA — project notes

Premium Persian (RTL) watch store. Vite + React + Tailwind, no backend.

## Run

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

The app is served on host port 3000 by the Vite dev server (bind-mounted source,
`npm run dev`, HMR). `node_modules` lives in the `velora_node_modules` volume and
is installed on container start from `package.json`; delete the volume only if
dependencies get out of sync with the manifest.

## Things that are not obvious

- **There is no API, database or image assets.** Everything is client-side.
  - Products/categories: `src/data/products.js` (prices in Toman, Persian copy).
  - Watches are **hand-drawn SVG** in `src/components/WatchVisual.jsx`
    (`gold | silver | rose | black`). No photos anywhere — don't add `<img>`
    placeholders for products.
  - Cart: React context in `src/context/CartContext.jsx`, persisted to
    `localStorage` under `velora-cart-v1`.
  - Checkout: client-only. A submitted order is stored in
    `localStorage` (`velora-orders-v1`) and a tracking code is shown. There is no
    payment gateway wired up — do not claim a payment was taken.
- **RTL**: `dir="rtl"` on `<html>`; all copy is Persian, only the brand wordmark
  and model names stay Latin. The header row is `dir="ltr"` so the wordmark sits
  on the physical left, matching the hero reference.
- **Hero composition** (`src/sections/Hero.jsx`): the "hourglass" waist is made
  by two `bg-sand` ellipses clipped by the dark panel (`overflow-hidden`), and the
  watch sits above them. The ellipse colour must stay identical to the page
  background (`bg-sand`) or the cut-out look breaks.
- **Sandbox host allowlist**: `vite.config.js` only adds
  `.<BASE44_SANDBOX_HOST_DOMAIN>` to `server.allowedHosts` when
  `BASE44_PREVIEW_MODE === '1'`, and enables watch polling the same way. Outside
  the sandbox behaviour is unchanged.

## Verify

- `curl -sI http://localhost:3000/` → 200 and HTML containing `VELORA`.
- Routes: `/`, `/shop`, `/product/:id`, `/cart`, `/checkout`, `/about`, `/contact`.
- Cart flow: add from the hero or a product page → `/cart` count updates → the
  cart survives a reload (localStorage).
