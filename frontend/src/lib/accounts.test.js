import { describe, expect, it } from 'vitest';
import { validateAuth } from './accounts.js';

const good = { name: 'Asha', username: 'asha_k', email: 'asha@gmail.com', password: 'Passw0rd', confirm: 'Passw0rd' };

describe('sign up', () => {
  it('accepts correct details', () => expect(validateAuth(good, true)).toEqual({}));

  it('explains each mistake', () => {
    const errors = validateAuth({ name: '', username: 'a!', email: 'asha@yahoo.com', password: 'weak', confirm: 'other' }, true);
    expect(Object.keys(errors).sort()).toEqual(['confirm', 'email', 'name', 'password', 'username']);
  });

  it('treats usernames without caring about capitals', () => {
    expect(validateAuth({ ...good, username: 'Asha_K' }, true)).toEqual({});
  });

  it('only takes Gmail addresses', () => {
    expect(validateAuth({ ...good, email: 'asha@outlook.com' }, true).email).toMatch(/Gmail/);
  });
});

describe('log in', () => {
  it('takes a username or an email', () => {
    expect(validateAuth({ identifier: 'asha_k', password: 'x' }, false)).toEqual({});
    expect(validateAuth({ identifier: 'asha@gmail.com', password: 'x' }, false)).toEqual({});
  });

  it('needs both fields', () => {
    expect(Object.keys(validateAuth({ identifier: ' ', password: '' }, false)).sort()).toEqual(['identifier', 'password']);
  });
});
