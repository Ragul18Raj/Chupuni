import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { errorHandler, notFound } from './errors.js';
import { requireAuth } from './middleware/auth.js';
import { authRouter } from './routes/auth.js';
import { chatRouter } from './routes/chat.js';
import { catalogRouter } from './routes/catalog.js';
import { learningRouter } from './routes/learning.js';
import { progressRouter } from './routes/progress.js';
import { quizRouter } from './routes/quiz.js';
import { remarksRouter } from './routes/remarks.js';

/* Builds the Express app without starting it, so tests can use it directly */
export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: '50kb' }));
  app.use(cookieParser());

  const api = express.Router();
  api.get('/health', (_req, res) => {
    res.json({ ok: true, database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
  });
  api.use('/auth', authRouter);
  api.use(catalogRouter); // public: anyone can browse courses

  // Everything below needs a logged-in learner; checked once here
  const members = express.Router();
  members.use(requireAuth);
  members.use(learningRouter, quizRouter, progressRouter, remarksRouter, chatRouter);
  members.use(() => { throw notFound('That API route'); });
  api.use(members);

  app.use('/api', api);
  app.use(errorHandler);
  return app;
}
