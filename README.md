# Javohir's Portfolio

A React and Vite portfolio with an AI chat endpoint.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `backend/.env.example` to `backend/.env` and set `GEMINI_API_KEY` in `backend/.env`.
3. In one terminal, run `node backend/server.js`.
4. In another terminal, run `npm run dev`.

Vite proxies `/api` requests to the local Express server on port 3001. The local
server enforces a limit of 20 API requests per minute.

## Deploy to Vercel

1. Import the GitHub repository into Vercel and select the Vite framework.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Add `GEMINI_API_KEY` in the Vercel project's Environment Variables. Optionally
   set `GEMINI_MODEL` if you want to use a model other than the default.
4. Redeploy after setting or changing environment variables.

Vercel deploys `api/chat.js` as the same-origin `/api/chat` function, so the
frontend does not need a public backend URL or cross-origin CORS access. Never
use a `VITE_` prefix for the Gemini key; Vite exposes `VITE_` variables to
browser code. The function includes a per-instance in-memory rate limit. For
stronger rate limiting across serverless instances, configure a durable shared
rate-limit store or Vercel Firewall rules.

## Verify the production build

```powershell
npm run build
```

Keep local `.env` files out of commits. The repository ignores `.env` files;
only `.env.example` is intended to be committed.
