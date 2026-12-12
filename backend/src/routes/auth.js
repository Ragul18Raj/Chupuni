import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { config } from '../config.js';
import { ApiError } from '../errors.js';
import { clearSessionCookie, requireAuth, setSessionCookie } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { User } from '../models/index.js';
import { loginSchema, registerSchema, USERNAME_PATTERN } from '../validation.js';

export const authRouter = Router();

// Slows down password guessing; switched off in tests
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skip: () => config.isTest,
  handler: (_req, res) => res.status(429).json({
    error: { code: 'TOO_MANY_TRIES', message: 'Too many tries. Wait 15 minutes and try again.' },
  }),
});

authRouter.get('/username-available', async (req, res) => {
  const username = String(req.query.username ?? '').trim().toLowerCase();
  if (!USERNAME_PATTERN.test(username)) return res.json({ available: false, valid: false });
  res.json({ available: !(await User.exists({ username })), valid: true });
});

authRouter.post('/register', authLimit, validateBody(registerSchema), async (req, res) => {
  const { name, username, email, password } = req.body;

  // Check both, so the form can show both problems at once
  const [usernameTaken, emailTaken] = await Promise.all([User.exists({ username }), User.exists({ email })]);
  const fields = {};
  if (usernameTaken) fields.username = 'That username is taken. Try another.';
  if (emailTaken) fields.email = 'That email already has an account. Log in instead.';
  if (usernameTaken || emailTaken) {
    throw new ApiError(409, usernameTaken ? 'USERNAME_TAKEN' : 'EMAIL_TAKEN', Object.values(fields)[0], { fields });
  }

  let user;
  try {
    user = await User.create({ name, username, email, passwordHash: await bcrypt.hash(password, 12) });
  } catch (err) {
    if (err?.code !== 11000) throw err;
    // someone else took it between the check above and now
    const field = err.keyPattern?.email ? 'email' : 'username';
    throw new ApiError(409, field === 'email' ? 'EMAIL_TAKEN' : 'USERNAME_TAKEN', `That ${field} is already in use.`, {
      fields: { [field]: `That ${field} is already in use.` },
    });
  }
  setSessionCookie(res, user);
  res.status(201).json({ user: user.toPublic() });
});

authRouter.post('/login', authLimit, validateBody(loginSchema), async (req, res) => {
  const { identifier, password } = req.body;
  const query = identifier.includes('@') ? { email: identifier } : { username: identifier };
  const user = await User.findOne(query).select('+passwordHash');
  // Same message whether the account or the password is wrong
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new ApiError(401, 'INVALID_LOGIN', 'Username, email or password is not right.');
  }
  setSessionCookie(res, user);
  res.json({ user: user.toPublic() });
});

authRouter.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  res.status(204).end();
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user.toPublic() });
});
