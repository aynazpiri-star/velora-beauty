# لومیِل — Lumiel (Persian storefront)

React + Vite single-page storefront, Persian/RTL, built from the supplied reference design.

## Run

```bash
docker compose -f docker-compose.base44.yml up -d --build
# app: http://localhost:3000 (Vite dev server on 5173 inside the container)
```

The compose service installs dependencies from `package-lock.json` on every start and runs
`vite` with the repo bind-mounted, so source edits hot-reload.

## Layout of the code

- `src/App.jsx` — page composition and the shared add-to-cart / toast wiring.
- `src/components/*.jsx` + a co-located `*.css` per section (header, hero, products, story,
  editorial grid, moodboard, promo, contact, footer, cart drawer, product modal).
- `src/context/CartContext.jsx` — cart state, persisted to `localStorage` (`lumiel-cart-v1`).
- `src/data/products.js` — product catalogue and categories. Array order is the visual
  order: the list is laid out RTL, so the first entry appears on the right.
- `src/lib/format.js` — Persian digits and `… تومان` price formatting.

## Non-obvious details

- Images in `public/assets` were cropped out of the single reference screenshot. `hero.jpg`
  and `promo.jpg` had the baked-in headline/buttons painted out so real HTML text and
  buttons sit on top. Replace them with the original photography when the source files are
  available — keep the same aspect ratios (hero ≈ 3.07:1, promo ≈ 6:1).
- Fonts are self-hosted (`public/fonts`): Vazirmatn for Persian text, Fraunces for the
  `lumiel` wordmark. No network font loading.
- The dripping header edge is `public/assets/drip.svg`, stretched full width under the
  sticky bar.
- Checkout is local only: the order form validates name/phone/address, stores the order in
  `localStorage` (`lumiel-orders`) and shows a tracking code. There is no payment gateway
  or backend.
- `vite.config.js` extends `server.allowedHosts` with the sandbox host domain only when
  `BASE44_PREVIEW_MODE=1`; with the flag unset Vite keeps its default host checks.

## Checks

No test suite. Verify with `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/`
and exercise the page in the preview: filters, add to cart, cart quantity/remove, order form
and the newsletter form all run client-side.
