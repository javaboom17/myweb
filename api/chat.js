import {
  ChatServiceError,
  generateAssistantReply,
  normalizeMessages,
} from '../backend/chat-service.js';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestCounts = new Map();

function getClientKey(req) {
  const forwardedFor = req.headers['x-forwarded-for'];
  if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
    return forwardedFor.split(',').pop().trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(clientKey) {
  const now = Date.now();
  let entry = requestCounts.get(clientKey);

  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }

  entry.count += 1;
  requestCounts.set(clientKey, entry);

  if (requestCounts.size > 2000) {
    for (const [key, value] of requestCounts) {
      if (value.resetAt <= now) requestCounts.delete(key);
    }
    while (requestCounts.size > 2000) {
      requestCounts.delete(requestCounts.keys().next().value);
    }
  }

  return {
    allowed: entry.count <= RATE_LIMIT_MAX_REQUESTS,
    retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const limit = checkRateLimit(getClientKey(req));
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSeconds));
    return res.status(429).json({ error: 'Too many chat requests. Please try again shortly.' });
  }

  try {
    const messages = normalizeMessages(req.body?.messages);
    const reply = await generateAssistantReply(messages);
    return res.status(200).json({ reply });
  } catch (error) {
    if (!(error instanceof ChatServiceError)) {
      console.error('Unexpected chat function error:', error);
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
}
