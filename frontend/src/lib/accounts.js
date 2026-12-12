/* Demo accounts kept in this browser only. There is no server yet, so this
   shows how sign-in works but is not real security: anyone using this browser
   can open its storage. Swap these for backend calls when there is a backend.
   Passwords are salted and hashed, never saved as plain text. */

const toHex = bytes => [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
const fromHex = hex => Uint8Array.from(hex.match(/../g), pair => parseInt(pair, 16));

export async function hashPassword(password, saltHex) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Accounts need a secure address. Open the site on localhost or https.');
  }
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 210_000 }, key, 256);
  return { salt: toHex(salt), hash: toHex(new Uint8Array(bits)) };
}

export const normaliseEmail = email => email.trim().toLowerCase();

/* Returns { field: message } for everything that is wrong. {} means valid. */
export function validateAuth({ name, email, password, confirm }, registering) {
  const errors = {};
  const mail = email.trim();

  if (!mail) errors.email = 'Enter your email address.';
  else if (registering && !/^[a-z0-9._%+-]+@gmail\.com$/i.test(mail)) errors.email = 'Please enter a valid Gmail address.';
  else if (!/^\S+@\S+\.\S+$/.test(mail)) errors.email = 'That email address looks incomplete.';

  if (registering) {
    if (name.trim().length < 2) errors.name = 'Enter your name (2 letters or more).';
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      errors.password = 'Use 8+ characters with uppercase, lowercase and a number.';
    }
    if (password !== confirm) errors.confirm = 'Passwords do not match.';
  } else if (password.length < 8) {
    errors.password = 'Your password has at least 8 characters.';
  }
  return errors;
}
