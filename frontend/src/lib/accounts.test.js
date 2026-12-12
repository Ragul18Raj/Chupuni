import { describe, expect, it } from 'vitest';
import { hashPassword, validateAuth } from './accounts.js';

const good = { name: 'Asha', email: 'asha@gmail.com', password: 'Passw0rd', confirm: 'Passw0rd' };

describe('sign up and log in', () => {
  it('accepts correct details', () => expect(validateAuth(good, true)).toEqual({}));

  it('explains each mistake', () => {
    const errors = validateAuth({ name: '', email: 'asha@yahoo.com', password: 'weak', confirm: 'other' }, true);
    expect(Object.keys(errors).sort()).toEqual(['confirm', 'email', 'name', 'password']);
  });

  it('only asks for Gmail when signing up', () => {
    expect(validateAuth({ ...good, email: 'asha@yahoo.com' }, false)).toEqual({});
  });

  it('never stores the password itself, and needs the right one to match', async () => {
    const saved = await hashPassword('Passw0rd');
    expect(JSON.stringify(saved)).not.toContain('Passw0rd');
    expect((await hashPassword('Passw0rd', saved.salt)).hash).toBe(saved.hash);
    expect((await hashPassword('passw0rd', saved.salt)).hash).not.toBe(saved.hash);
  });
});
