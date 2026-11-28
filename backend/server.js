import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ChatServiceError,
  generateAssistantReply,
  normalizeMessages,
} from './chat-service.js';

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '.env') });

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5500',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:5174',
      'https://javaportfolia.vercel.app',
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

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    model: process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const messages = normalizeMessages(req.body?.messages);
    const reply = await generateAssistantReply(messages);
    return res.json({ reply });
  } catch (error) {
    if (!(error instanceof ChatServiceError)) {
      console.error('Unexpected chat route error:', error);
    }
    return res
      .status(error instanceof ChatServiceError ? error.statusCode : 500)
      .json({
        error:
          error instanceof ChatServiceError
            ? error.message
            : 'An unexpected chat service error occurred.',
      });
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`Gemini model: ${process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite'}`);
});
