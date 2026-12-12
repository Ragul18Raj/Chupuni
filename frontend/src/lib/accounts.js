/* The sign-up and log-in rules, checked in the browser for instant feedback.
   The server checks the same rules again (backend/src/validation.js); its
   answer is the one that counts. */

export const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
const GMAIL = /^[a-z0-9._%+-]+@gmail\.com$/i;
const STRONG = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,72}$/;

export const normaliseUsername = username => username.trim().toLowerCase();

/* Returns { field: message } for everything that is wrong. {} means valid.
   Signing up: name, username, email, password, confirm.
   Logging in: identifier (username or email), password. */
export function validateAuth(values, registering) {
  const errors = {};

  if (!registering) {
    if (!values.identifier?.trim()) errors.identifier = 'Enter your username or email.';
    if (!values.password) errors.password = 'Enter your password.';
    return errors;
  }

  const { name = '', username = '', email = '', password = '', confirm = '' } = values;
  if (name.trim().length < 2) errors.name = 'Enter your name (2 letters or more).';
  else if (name.trim().length > 60) errors.name = 'Keep your name under 60 characters.';

  if (!USERNAME_PATTERN.test(normaliseUsername(username))) {
    errors.username = 'Use 3–20 letters, numbers or underscores.';
  }

  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!GMAIL.test(email.trim())) errors.email = 'Please enter a valid Gmail address.';

  if (!STRONG.test(password)) errors.password = 'Use 8–72 characters with uppercase, lowercase and a number.';
  if (password !== confirm) errors.confirm = 'Passwords do not match.';
  return errors;
}
