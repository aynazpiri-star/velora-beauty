# Maison Peonia — run notes

Persian (RTL) luxury flower boutique storefront. React + Vite front end, small Express API,
both started from `docker-compose.base44.yml`.

## Services

- `web` — Vite dev server on host port **3000** (the preview entry point). Proxies `/api` to the API
  service, so the browser only ever talks to one origin.
- `api` — Express on port 4000 (internal only). Serves the catalog, orders, custom-order requests,
  contact messages and newsletter sign-ups.

Both containers run `npm install` into their own named `node_modules` volume on start, then a
watch-mode dev command (`vite`, `node --watch`), so edits in the repo apply without a rebuild.

## Data

There is no database. `server/store.js` persists JSON to `/data/db.json` inside the `api-data`
volume (`DATA_DIR=/data`). The catalog itself is code (`server/catalog.js`), so products change by
editing that file; orders and form submissions are runtime data.

## Sandbox-only overrides

`BASE44_PREVIEW_MODE=1` (set by the platform) makes `vite.config.js` append
`.${BASE44_SANDBOX_HOST_DOMAIN}` to `server.allowedHosts`, because the preview proxy forwards the
request with a rotating sandbox host name. `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` is passed through
for the same reason. With the flag unset, Vite keeps its default host checking and nothing else
changes. File watching uses polling because the source is a bind mount.

## Typography rules

- Persian text must never be letter-spaced — it breaks the joined script. Letter-spacing is only used
  on the Latin wordmark (`.brand-word`).
- Hero headings use Noto Nastaliq Urdu and need `line-height` ≥ 1.9 or descenders clip.
- Fonts are self-hosted in `public/fonts` (no external font CDN at runtime).

## Verifying

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/        # 200
curl -s http://localhost:3000/api/products | head -c 200               # catalog JSON
docker compose -f docker-compose.base44.yml ps                         # both healthy
```

Run any node/scripting work inside a container (`docker compose ... exec -T api node -e ...`) —
the sandbox host has no project dependencies installed.

There is no automated test suite; flows were checked end to end in the running app
(catalog filtering/sorting/search, product options, bag, checkout → order confirmation, custom order,
contact, newsletter).
