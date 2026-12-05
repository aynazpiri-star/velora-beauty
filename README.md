# Maison Peonia

بوتیک گل‌های خاص — فروشگاه اینترنتی فارسی و راست‌به‌چپ با طراحی تاریک و ادیتوریال.

Persian (RTL) flower boutique built with React + Vite and a small Express API.

## Run locally (Docker)

```bash
docker compose -f docker-compose.base44.yml up -d
```

- Storefront: http://localhost:3000
- API: http://localhost:4000 (also reachable through the storefront at `/api`)

## Structure

- `src/` — React app (pages, components, cart context)
- `server/` — Express API: catalog, orders, custom orders, contact, newsletter
- `public/images`, `public/fonts` — self-hosted photography and Persian/Latin webfonts

Setup details and sandbox notes live in `AGENTS.md`.
