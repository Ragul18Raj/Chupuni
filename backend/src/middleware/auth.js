import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { unauthenticated } from '../errors.js';
import { User } from '../models/index.js';

const cookieOptions = () => ({
  httpOnly: true, // page scripts can't read it, so injected scripts can't steal it
  sameSite: 'lax',
  secure: config.isProduction,
  maxAge: config.sessionDays * 24 * 60 * 60 * 1000,
  path: '/',
});

export function setSessionCookie(res, user) {
  const token = jwt.sign({ sub: user.id }, config.jwtSecret, { expiresIn: `${config.sessionDays}d` });
  res.cookie(config.cookieName, token, cookieOptions());
}

export function clearSessionCookie(res) {
  const { maxAge: _ignored, ...options } = cookieOptions();
  res.clearCookie(config.cookieName, options);
}

async function userFromRequest(req) {
  const token = req.cookies?.[config.cookieName];
  if (!token) return null;
  try {
    const { sub } = jwt.verify(token, config.jwtSecret);
    return await User.findById(sub);
  } catch {
    return null; // expired or tampered token: treat as logged out
  }
}

/* Puts the logged-in user on req.user, or answers 401 */
export async function requireAuth(req, _res, next) {
  req.user = await userFromRequest(req);
  if (!req.user) throw unauthenticated();
  next();
}

/* Puts the user on req.user when there is one; never refuses */
export async function optionalAuth(req, _res, next) {
  req.user = await userFromRequest(req);
  next();
}
