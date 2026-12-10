# Lumiel — Persian RTL luxury haircare storefront

Single-page React storefront recreating the "Lumiel" reference design in Persian (RTL).

## Run

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

Vite dev server on host port 3000 (bind-mounted source, hot reload). Dependencies are
installed at container start (`npm ci`) into a volume at `/app/node_modules`, so a
`package.json` change needs a rebuild of that volume, not a code edit.

## Things that are not obvious

- **Fonts are self-hosted** in `public/fonts`: Vazirmatn (Arabic subset, weights 300–700)
  for Persian, Playfair Display for the Latin `lumiel` wordmark. No Google Fonts request,
  so the page never depends on the network at runtime.
- **All photography in `public/images` was cropped out of the ten reference screenshots**,
  not sourced elsewhere. Product shots (`p-*`, `rec-shampoo`, `col-jar`, `col-bottle-orange`,
  `col2-bottle`, `footer-tube`) are alpha-keyed WebP cut-outs: the light card background was
  removed by keying on colour distance to the median border colour. That is why product
  images need no `mix-blend-mode` and can sit on white, pink, burgundy or lavender surfaces.
  Model/editorial crops keep their original background and are feathered with CSS masks
  (`-webkit-mask-image`) so they melt into the section colour. If you swap a crop, keep the
  mask in mind: a hard-edged rectangle will show.
- **Cart** lives in `src/context/CartContext.jsx` and persists to `localStorage` under the key
  `lumiel-cart`. Prices are stored as plain numbers and formatted to Persian digits + `تومان`
  by `src/lib/format.js` — never pre-format a price into the data file.
- **The dripping header edge** is generated in `src/components/Drips.jsx` from a table of
  `[x, width, depth]` triples; each drip is its own `<path>` so it can pulse independently.
  Add drips by adding triples (x is in the 1440-wide viewBox).
- **Sandbox-only override**: `vite.config.js` allows the preview host family
  (`.<BASE44_SANDBOX_HOST_DOMAIN>`) only when `BASE44_PREVIEW_MODE === "1"`. With the flag
  unset, Vite's default host rules apply — nothing else in the app reads the flag.
- **Layout note**: `.stack` in `App.jsx` insets the section cards from the viewport edge;
  each section then pads its own content with `.shell`. Adding a section outside `.stack`
  makes it full-bleed.

## Verify

- `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/` → 200
- The page must stay free of horizontal overflow at 375 / 768 / 1280 px
  (`document.documentElement.scrollWidth <= clientWidth + 2`).
- Cart: add a product → header counter increments, drawer totals recalculate, remove → empty
  state. Newsletter rejects `not-an-email` and accepts `name@example.com`.
- Navigation: every header link scrolls to its section landing 104 px below the top
  (`scroll-margin-top`), and the mobile burger menu closes after a link is chosen.
