/* Settings come from backend/.env (see .env.example). Every value has a
   default that works on a developer machine with MongoDB on localhost. */
try { process.loadEnvFile(new URL('../.env', import.meta.url)); } catch { /* no .env file: use defaults */ }

const env = process.env;
const isProduction = env.NODE_ENV === 'production';

if (isProduction && !env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production.');
}

export const config = {
  isProduction,
  isTest: env.NODE_ENV === 'test' || Boolean(env.VITEST),
  port: Number(env.PORT ?? 5000),
  mongoUri: env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/chupuni',
  jwtSecret: env.JWT_SECRET ?? 'dev-only-secret-change-me',
  clientOrigin: env.CLIENT_ORIGIN ?? 'http://localhost:5510',
  // Activity days (for the consistency chart) are counted in this time zone
  timeZone: env.APP_TIMEZONE ?? 'Asia/Kolkata',
  // OpenAI key for the study assistant (AI_API in .env). Chat is off without it.
  aiApiKey: env.AI_API?.trim() || '',
  aiModel: env.AI_MODEL?.trim() || 'gpt-4o-mini',
  cookieName: 'chupuni_token',
  sessionDays: 7,
};
