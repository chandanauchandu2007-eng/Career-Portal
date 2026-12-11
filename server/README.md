# Supabase setup

1. In Supabase, create a project and copy its project URL and server-side secret key.
2. Copy `.env.example` to `.env`, then set `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, and a private `JWT_SECRET`.
3. Run `supabase-schema.sql` in the Supabase SQL Editor.
4. From this directory, run `npm run seed` to load the sample careers. Optionally run `node seedEvents.js` to load sample events, then start with `npm run dev`.
5. For AI recommendations, set `GEMINI_API_KEY` in `.env`. The app also provides a local recommendation fallback when the key is not configured.

Keep the Supabase secret key and `.env` on the server only. Never put the secret key in the Vite client or commit `.env`. The server uses this key for database operations; its JWT-protected routes enforce user access.

The career seed inserts or updates sample careers. The event seed replaces all existing events with its sample data. Existing users and test results stored in MongoDB are not automatically copied; migrate those records separately if they need to be retained.
