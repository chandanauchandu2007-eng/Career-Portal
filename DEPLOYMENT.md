# Deploy Career Portal

This project uses Vercel for the Vite frontend, Render for the Express API, and Supabase for its database.

## 1. Prepare Supabase

1. Create a Supabase project.
2. Run `server/supabase-schema.sql` in the Supabase SQL Editor.
3. Keep the project URL and secret key handy for the Render environment. Never add the secret key to the frontend or commit it.

## 2. Deploy the API to Render

1. In Render, create a Blueprint from this repository and confirm the `render.yaml` service.
2. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the service environment. Render generates `JWT_SECRET`.
3. Deploy the service and copy its public URL, for example `https://career-portal-api.onrender.com`.

The service has a health check at `/api/health`. To enable AI recommendations, optionally add `GEMINI_API_KEY`. To send password-reset emails, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and optionally `SMTP_FROM`.

## 3. Deploy the frontend to Vercel

1. Import this repository into Vercel and set the project root directory to `client`.
2. Set these environment variables for the Production environment:
   - `VITE_API_URL`: the Render API URL, with no trailing slash
   - `VITE_SUPABASE_URL`: the Supabase project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: the Supabase publishable key (not the secret key)
3. Deploy and copy the resulting frontend URL.

## 4. Connect the services

In the Render service environment, set `CLIENT_URL` to the exact Vercel production URL, then redeploy the API. This enables browser requests from the frontend and supplies the origin used in password-reset links.

To load sample careers, configure the server environment locally using `server/.env.example`, then run `npm ci` and `npm run seed` from `server`. Only seed sample events if desired; the event seed replaces existing events.

After changing any `VITE_*` setting, redeploy the frontend because Vite embeds those values at build time.
