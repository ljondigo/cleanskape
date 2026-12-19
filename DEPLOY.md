# Deploying Klean Compound

Client (React/Vite) → **Vercel**. Server (Express/Mongoose) → **Render** (or Railway/Fly.io — any host
that runs a long-lived Node process works the same way). They're deployed separately; Vercel does not
run the Express server.

## 1. Push to GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin master
```

## 2. Deploy the server (Render)

1. New **Web Service** on Render, pointing at this repo.
2. **Root Directory**: `server`
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. Environment variables (Render → Environment):
   - `MONGODB_URI` — your Atlas connection string
   - `CLIENT_ORIGIN` — leave blank for now; you'll set this after step 3 once you know the Vercel URL
   - `SMTP_*` / `NOTIFY_EMAIL` — optional, same as local
   - `PORT` — Render sets this automatically; the app already reads `process.env.PORT`
6. Deploy, then confirm `https://<your-render-app>.onrender.com/api/health` returns `{"ok":true}`.
7. **Atlas Network Access**: add Render's outbound IPs (or `0.0.0.0/0` for simplicity) to your cluster's
   IP Access List, or the server won't be able to connect from Render's servers.

## 3. Deploy the client (Vercel)

1. New Project on Vercel, pointing at this repo.
2. **Root Directory**: `client` (Vercel auto-detects the Vite framework preset from there)
3. Environment variable: `VITE_API_URL` = the Render URL from step 2 (e.g. `https://cleanskape-api.onrender.com`)
4. Deploy. Vite bakes `VITE_API_URL` in at build time, so if you change it later you need to redeploy,
   not just restart.

## 4. Close the loop on CORS

Once you have the Vercel production URL, go back to Render and set `CLIENT_ORIGIN` to it exactly
(e.g. `https://cleanskape.vercel.app`, no trailing slash), then redeploy the server. Until this is set,
the API allows any origin — fine for early testing, but lock it down before sharing the link widely.

Note: Vercel preview deployments (per-branch/per-PR URLs) will get a different origin each time and will
be blocked by CORS unless you also add them to `CLIENT_ORIGIN`. Not worth solving unless you need preview
deploys to submit real leads.

## 5. Smoke test

Submit the Contact form on the live Vercel URL and confirm a new document appears in the `leads`
collection in Atlas (Atlas → Browse Collections).
