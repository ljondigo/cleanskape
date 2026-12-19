# Klean Compound Property Care - Website

A MERN-stack business website for Klean Compound Property Care, built from the Stitch design mockups in
`stitch_cleanskape_property_care_website/` (kept in this repo as the original design reference).

## Stack

- **Client**: React 18 + Vite + React Router + Tailwind CSS
- **Server**: Node + Express + Mongoose (MongoDB)
- Forms (booking / inquiry / contact) POST to the API and are stored as `Lead` documents. Email
  notification is optional (see `server/.env.example`).

## Getting started

1. Copy the env files and fill in values:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```
   `server/.env` needs a `MONGODB_URI` — either a local MongoDB (`mongodb://127.0.0.1:27017/cleanskape`
   is the default if you don't set one) or an Atlas connection string. The `SMTP_*` / `NOTIFY_EMAIL`
   variables are optional; leave them blank to skip email notifications (leads still save to MongoDB).

2. Install dependencies for both apps:
   ```bash
   npm run install:all
   ```

3. Run both the client and server together:
   ```bash
   npm run dev
   ```
   - Client: http://localhost:5173
   - API: http://localhost:5000

## Project layout

```
client/   React app (pages, components, Tailwind design system)
server/   Express API (single POST /api/leads endpoint backed by MongoDB)
stitch_cleanskape_property_care_website/   Original Stitch design exports (reference only)
```

## Deploying

See [DEPLOY.md](DEPLOY.md) for step-by-step instructions (client on Vercel, server on Render).

## Notes

- Images currently use the placeholder URLs from the Stitch exports
  (`lh3.googleusercontent.com/aida-public/...`). Swap these for your own property photos in
  `client/src/pages/*.jsx` when ready.
- There's no admin UI or authentication — leads are written to MongoDB only. Query them directly
  (e.g. via `mongosh` or MongoDB Compass) or connect a BI/CRM tool to the `leads` collection.

## Brand

Official name: **Klean Compound Property Care** (short brand: **Klean Compound**).
Palette (sampled from the supplied business card) lives only in `client/tailwind.config.js` under `brand`:
navy `#072341`, teal `#2AA2AD`, light teal `#58B6BC`, deep teal `#19909E`, teal-ink `#0E7A87` (text-safe teal), soft neutral `#F3F7F7`.
Logo assets are in `client/public/brand/` (horizontal + icon, light/dark SVG) and `client/public/favicon.svg`.
