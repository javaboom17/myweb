import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '.env') });

const app = express();
const PORT = Number(process.env.PORT || 3001);
const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim();
const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5500',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:5174',
    ],
  })
);
app.use(express.json({ limit: '64kb' }));
app.use(
  '/api/',
  rateLimit({
    windowMs: 60_000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

const SYSTEM_PROMPT = `You are Javohir's personal AI assistant.
Only answer questions about Javohir's skills, projects, and IT-related topics.
Politely decline anything else.

About Javohir:
- Full name: Javohir Abduvohidov
- Role: Front-end developer (React ecosystem)
- Skills: HTML5, CSS3, JavaScript (ES6+), React, React Hooks, Node.js, Express,
  Git/GitHub, REST APIs, Vite, Web Speech API, Gemini API integrations
- Signature projects:
  1. AI Personal Assistant — chatbot with Gemini API, voice input, Express proxy with rate limiting
  2. Portfolio website — canvas particle "WELCOME" animation (React Bits ParticleText), dark/light themes
  3. E-commerce dashboard — React + Node.js admin panel
  4. Weather app — real-time API data with geolocation
- Contact: abdivohidovsunatillo@gmail.com
Keep answers concise, friendly, and helpful. If asked about non-IT topics,
politely say you only discuss Javohir and IT topics.`;

app.get('/api/health', (req, res) => {
  res.json({ ok: true, model: GEMINI_MODEL });
});

app.post('/api/chat', async (req, res) => {
  const incomingMessages = req.body?.messages;
  if (!Array.isArray(incomingMessages) || incomingMessages.length === 0) {
    return res.status(400).json({ error: 'A non-empty messages array is required.' });
  }

  const messages = incomingMessages
    .filter(
      (message) =>
        message &&
        (message.role === 'user' || message.role === 'assistant') &&
        typeof message.content === 'string' &&
        message.content.trim().length > 0
    )
    .slice(-12)
    .map((message) => ({
      role: message.role,
      content: message.content.slice(0, 2000),
    }));

  if (messages.length === 0) {
    return res.status(400).json({ error: 'No valid chat messages were provided.' });
  }

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in backend/.env.' });
  }

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GEMINI_API_KEY}`,
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        temperature: 0.7,
        max_tokens: 512,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`Gemini API returned HTTP ${response.status}:`, detail);
      return res.status(502).json({
        error: `Gemini API request failed with HTTP ${response.status}. Check GEMINI_MODEL and backend logs.`,
      });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      console.error('Gemini API response did not include a text reply.');
      return res.status(502).json({ error: 'Gemini returned an empty reply.' });
    }

    return res.json({ reply: reply.trim() });
  } catch (error) {
    console.error('Chat request failed:', error);
    return res.status(502).json({
      error: 'Could not complete the Gemini API request. Check backend logs and network access.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`Gemini model: ${GEMINI_MODEL}`);
});
