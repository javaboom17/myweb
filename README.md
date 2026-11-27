# Javohir's Portfolio

A responsive React portfolio built with Vite. It features animated text, a
scroll-expanding image, project and skills sections, a dark/light theme, and a
Gemini-powered AI chat assistant.

## Features

- **ParticleText** and **ShinyText** hero animations
- Scroll-driven image expansion using **ScrollExpand**
- About, skills, projects, and contact sections
- Responsive layout with a dark/light theme toggle
- AI chat with voice input, powered by Gemini through a backend proxy
- Express backend for local development and a Vercel serverless chat function

## Requirements

- Node.js 18 or newer
- npm
- A Gemini API key to use the AI chat

## Run locally

Install the project dependencies:

```sh
npm install
```

Create `backend/.env` from the example file.

macOS/Linux:

```sh
cp backend/.env.example backend/.env
```

Windows PowerShell:

```powershell
Copy-Item backend\.env.example backend\.env
```

Add your Gemini API key to `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Start the backend and frontend in separate terminals from the project root:

```sh
node backend/server.js
```

```sh
npm run dev
```

Vite proxies `/api` requests to the local Express server on port `3001`. The
local backend limits API requests to 20 per minute.

## Deploy to Vercel

1. Import the GitHub repository into Vercel and select the Vite framework.
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Add `GEMINI_API_KEY` under the Vercel project's Environment Variables. You may
   also set `GEMINI_MODEL`; otherwise, the default model is used.
4. Deploy or redeploy the project.

Vercel deploys `api/chat.js` as the same-origin `/api/chat` function. The API key
is read by the server and must not be exposed in frontend code or named with the
`VITE_` prefix. Vercel's function uses a per-instance in-memory rate limit; for
stronger rate limiting across serverless instances, configure a durable shared
rate-limit store or Vercel Firewall rules.

## Public assets

Place static files in `public/`. The profile image, ScrollExpand image, and
favicon are referenced as `/monkey.jpg`, `/cat.jpg`, and `/favicon.jpg`.

## Production build

Build the static site with:

```sh
npm run build
```

The generated site is written to `dist/`.

## Keep secrets private

Local `.env` files are ignored by Git. Commit `.env.example` only, and never
commit API keys or expose them through Vite frontend environment variables.
