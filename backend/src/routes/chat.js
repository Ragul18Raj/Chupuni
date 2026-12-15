import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { config } from '../config.js';
import { validateBody } from '../middleware/validate.js';
import { findCourse } from '../services/registrations.js';
import { buildMessages, openStream } from '../services/chat.js';
import { chatSchema } from '../validation.js';

/* The study assistant: POST /api/chat answers as a Server-Sent Events stream */
export const chatRouter = Router();

// Every call costs money, so each learner gets a small allowance (switched off in tests)
const chatLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skip: () => config.isTest,
  keyGenerator: req => String(req.user._id), // requireAuth has already run
  handler: (_req, res) => res.status(429).json({
    error: { code: 'TOO_MANY_TRIES', message: 'You are asking quickly. Wait a minute and try again.' },
  }),
});

chatRouter.post('/chat', chatLimit, validateBody(chatSchema), async (req, res) => {
  const course = req.body.courseSlug ? await findCourse(req.body.courseSlug) : null;
  const messages = await buildMessages({ user: req.user, course, history: req.body.messages });

  // Stop paying for tokens nobody will read when the browser goes away
  const abort = new AbortController();
  res.on('close', () => abort.abort());

  // Errors thrown up to here become normal JSON errors; after this, headers are sent
  const deltas = await openStream(messages, abort.signal);
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no', // tells nginx not to hold the stream back
  });
  const send = payload => res.write(`data: ${JSON.stringify(payload)}\n\n`);
  try {
    for await (const delta of deltas) send({ delta });
    send({ done: true });
  } catch (err) {
    if (!abort.signal.aborted) {
      console.error('chat stream failed', err);
      send({ error: 'The answer was cut off. Please ask again.' });
    }
  }
  res.end();
});
